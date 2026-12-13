import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { adminApi, catalogApi, progressApi } from '../../api/services';
import {
  LoadingState,
  ErrorState,
  ConfirmModal
} from '../../components/UI';
import { SPACING } from '../../theme/theme';
import { styles } from './adminStyles';
import AdminStatsTab from './AdminStatsTab';
import AdminUsersTab from './AdminUsersTab';
import AdminCatalogTab from './AdminCatalogTab';
import AdminAchievementsTab from './AdminAchievementsTab';

const EMPTY_ROCK_FORM = {
  name: '',
  scientificName: '',
  hardness: '6',
  composition: 'Silicatos',
  environment: 'Corteza terrestre',
  description: '',
  typeId: null,
  categoryId: null
};

const EMPTY_ACH_FORM = {
  name: '',
  slug: '',
  description: '',
  experience: '20',
  conditionType: 'distinct_rocks',
  conditionValue: '5'
};

export default function AdminScreen() {
  const scrollRef = useRef(null);
  const [tab, setTab] = useState('stats');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [actionMsg, setActionMsg] = useState('');

  const [stats, setStats] = useState(null);
  const [recognitions, setRecognitions] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);
  const [users, setUsers] = useState([]);
  const [roles, setRoles] = useState([]);
  const [rocks, setRocks] = useState([]);
  const [types, setTypes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [achievements, setAchievements] = useState([]);

  const [inspectedUser, setInspectedUser] = useState(null);
  const [inspectedData, setInspectedData] = useState({ collection: [], achievements: [] });
  const [editingUser, setEditingUser] = useState(null);
  const [userForm, setUserForm] = useState({ userName: '', email: '', phone: '' });

  const [newTypeName, setNewTypeName] = useState('');
  const [newCatName, setNewCatName] = useState('');
  const [newCatDesc, setNewCatDesc] = useState('');
  const [editingRockId, setEditingRockId] = useState(null);
  const [rockForm, setRockForm] = useState(EMPTY_ROCK_FORM);

  const [editingAchId, setEditingAchId] = useState(null);
  const [achForm, setAchForm] = useState(EMPTY_ACH_FORM);

  const [confirmState, setConfirmState] = useState({
    visible: false,
    title: '',
    message: '',
    onConfirm: null
  });

  const scrollToTop = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ y: 0, animated: true });
    }
  };

  const loadSectionData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      if (tab === 'stats') {
        const [st, recs, fbs] = await Promise.all([
          adminApi.getStats(),
          adminApi.getRecognitions({ limit: 10 }),
          adminApi.getFeedback({ limit: 10 })
        ]);
        setStats(st);
        setRecognitions(recs?.items || []);
        setFeedbacks(fbs?.items || []);
      } else if (tab === 'users') {
        const [uRes, rRes] = await Promise.all([
          adminApi.listUsers({ limit: 50 }),
          adminApi.listRoles()
        ]);
        setUsers(uRes?.items || []);
        setRoles(rRes?.items || []);
      } else if (tab === 'catalog') {
        const [rkRes, tRes, cRes] = await Promise.all([
          catalogApi.listRocks({ limit: 100 }),
          catalogApi.listTypes(),
          catalogApi.listCategories()
        ]);
        const loadedTypes = tRes?.items || [];
        const loadedCats = cRes?.items || [];
        setRocks(rkRes?.items || []);
        setTypes(loadedTypes);
        setCategories(loadedCats);
        setRockForm((prev) => ({
          ...prev,
          typeId: prev.typeId || loadedTypes[0]?.id || 1,
          categoryId: prev.categoryId || loadedCats[0]?.id || 1
        }));
      } else if (tab === 'achievements') {
        const aRes = await progressApi.listAllAchievements();
        setAchievements(aRes?.items || []);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [tab]);

  useEffect(() => {
    loadSectionData();
  }, [loadSectionData]);

  const askConfirm = (title, message, callback) => {
    setConfirmState({
      visible: true,
      title,
      message,
      onConfirm: async () => {
        setConfirmState((prev) => ({ ...prev, visible: false }));
        await callback();
      }
    });
  };

  const handleToggleUserStatus = (u) => {
    const nextStatus = u.status === 'active' ? 'blocked' : 'active';
    askConfirm(
      `${nextStatus === 'blocked' ? 'Bloquear' : 'Activar'} cuenta de ${u.userName}`,
      `¿Confirmas cambiar el estado de "${u.email}" a "${nextStatus}"?`,
      async () => {
        try {
          await adminApi.updateUser(u.id, { status: nextStatus });
          setActionMsg(`Estado de ${u.userName} actualizado a ${nextStatus}.`);
          loadSectionData();
        } catch (err) {
          setActionMsg(`Error: ${err.message}`);
        }
      }
    );
  };

  const handleChangeUserRole = async (u, roleId) => {
    try {
      await adminApi.updateUser(u.id, { roleId: Number(roleId) });
      setActionMsg(`Rol de ${u.userName} actualizado correctamente.`);
      loadSectionData();
    } catch (err) {
      setActionMsg(`Error: ${err.message}`);
    }
  };

  const handleInspectUser = async (u) => {
    setActionMsg('');
    try {
      const [col, ach] = await Promise.all([
        adminApi.getUserCollection(u.id, { limit: 50 }),
        adminApi.getUserAchievements(u.id, { limit: 50 })
      ]);
      const validCollection = (col?.items || []).filter((item) => item.rock != null);
      const validAchievements = (ach?.items || []).filter((item) => item.achievement != null);

      setInspectedUser(u);
      setInspectedData({
        collection: validCollection,
        achievements: validAchievements
      });
      scrollToTop();
    } catch (err) {
      setActionMsg(`Error al inspeccionar usuario: ${err.message}`);
    }
  };

  const startEditUser = (u) => {
    setEditingUser(u);
    setUserForm({
      userName: u.userName || '',
      email: u.email || '',
      phone: u.phone || ''
    });
    scrollToTop();
  };

  const handleSaveUserEdit = async () => {
    if (!editingUser) return;
    if (!userForm.userName.trim() || !userForm.email.trim()) {
      setActionMsg('El nombre de usuario y el correo son obligatorios.');
      return;
    }
    try {
      await adminApi.updateUser(editingUser.id, {
        userName: userForm.userName.trim(),
        email: userForm.email.trim(),
        phone: userForm.phone.trim() || null
      });
      setActionMsg(`Datos de ${userForm.userName} actualizados.`);
      setEditingUser(null);
      loadSectionData();
    } catch (err) {
      setActionMsg(`Error: ${err.message}`);
    }
  };

  const startEditRock = (r) => {
    setEditingRockId(r.id);
    setRockForm({
      name: r.name || '',
      scientificName: r.scientificName || '',
      hardness: String(r.hardness ?? '6'),
      composition: r.composition || 'Silicatos',
      environment: r.environment || 'Corteza terrestre',
      description: r.description || '',
      typeId: r.typeId || r.type?.id || types[0]?.id || 1,
      categoryId: r.categoryId || r.category?.id || categories[0]?.id || 1
    });
    scrollToTop();
  };

  const cancelEditRock = () => {
    setEditingRockId(null);
    setRockForm({
      ...EMPTY_ROCK_FORM,
      typeId: types[0]?.id || 1,
      categoryId: categories[0]?.id || 1
    });
  };

  const handleSaveRock = async () => {
    if (!rockForm.name.trim() || !rockForm.scientificName.trim()) {
      setActionMsg('Por favor completa el nombre común y el nombre científico.');
      return;
    }
    const parsedHardness = Math.min(10, Math.max(1, Math.round(Number(rockForm.hardness) || 6)));
    const payload = {
      name: rockForm.name.trim(),
      scientificName: rockForm.scientificName.trim(),
      hardness: parsedHardness,
      composition: rockForm.composition.trim() || 'Silicatos',
      environment: rockForm.environment.trim() || 'Corteza terrestre',
      description: rockForm.description.trim() || 'Espécimen registrado en el catálogo.',
      typeId: Number(rockForm.typeId || types[0]?.id || 1),
      categoryId: Number(rockForm.categoryId || categories[0]?.id || 1)
    };

    try {
      if (editingRockId) {
        await adminApi.updateRock(editingRockId, payload);
        setActionMsg(`Roca "${payload.name}" actualizada correctamente.`);
      } else {
        await adminApi.createRock({
          ...payload,
          formula: 'No aplica (Roca)',
          commonUses: 'Estudio geológico y construcción',
          streak: 'Blanca',
          color: 'Característico del espécimen',
          texture: 'Granular',
          density: 2.7,
          transparency: 0,
          tenacity: 1,
          imgUrl: 'default.jpg',
          mindatUrl: 'https://www.mindat.org/'
        });
        setActionMsg(`Roca "${payload.name}" añadida al catálogo con índice automático.`);
      }
      cancelEditRock();
      loadSectionData();
    } catch (err) {
      setActionMsg(`Error: ${err.message}`);
    }
  };

  const handleDeleteRock = (r) => {
    askConfirm(
      `Eliminar "${r.name}"`,
      '¿Confirmas retirar este espécimen del catálogo?',
      async () => {
        try {
          await adminApi.deleteRock(r.id);
          if (editingRockId === r.id) cancelEditRock();
          setActionMsg(`Roca ${r.name} eliminada del catálogo.`);
          loadSectionData();
        } catch (err) {
          setActionMsg(`Error: ${err.message}`);
        }
      }
    );
  };

  const handleCreateType = async () => {
    if (!newTypeName.trim()) return;
    try {
      await adminApi.createType({ name: newTypeName.trim() });
      setNewTypeName('');
      setActionMsg('Tipo de roca creado.');
      loadSectionData();
    } catch (err) {
      setActionMsg(`Error: ${err.message}`);
    }
  };

  const handleDeleteType = (t) => {
    askConfirm(
      `Eliminar Tipo "${t.name}"`,
      'Si tiene rocas asociadas, no se permitirá la eliminación para proteger el catálogo. ¿Continuar?',
      async () => {
        try {
          await adminApi.deleteType(t.id);
          setActionMsg(`Tipo ${t.name} eliminado.`);
          loadSectionData();
        } catch (err) {
          setActionMsg(`Error: ${err.message}`);
        }
      }
    );
  };

  const handleCreateCategory = async () => {
    if (!newCatName.trim() || !newCatDesc.trim()) {
      setActionMsg('Nombre y descripción de categoría son obligatorios.');
      return;
    }
    try {
      await adminApi.createCategory({
        name: newCatName.trim(),
        description: newCatDesc.trim()
      });
      setNewCatName('');
      setNewCatDesc('');
      setActionMsg('Categoría creada.');
      loadSectionData();
    } catch (err) {
      setActionMsg(`Error: ${err.message}`);
    }
  };

  const handleDeleteCategory = (c) => {
    askConfirm(
      `Eliminar Categoría "${c.name}"`,
      '¿Estás seguro de eliminar esta categoría del catálogo?',
      async () => {
        try {
          await adminApi.deleteCategory(c.id);
          setActionMsg(`Categoría ${c.name} eliminada.`);
          loadSectionData();
        } catch (err) {
          setActionMsg(`Error: ${err.message}`);
        }
      }
    );
  };

  const startEditAchievement = (a) => {
    setEditingAchId(a.id);
    setAchForm({
      name: a.name || '',
      slug: a.slug || '',
      description: a.description || '',
      experience: String(a.experience ?? '20'),
      conditionType: a.conditionType || 'distinct_rocks',
      conditionValue: String(a.conditionValue ?? '5')
    });
    scrollToTop();
  };

  const cancelEditAchievement = () => {
    setEditingAchId(null);
    setAchForm(EMPTY_ACH_FORM);
  };

  const handleSaveAchievement = async () => {
    if (!achForm.name.trim() || !achForm.slug.trim() || !achForm.description.trim()) {
      setActionMsg('Completa nombre, identificador (slug) y descripción del logro.');
      return;
    }
    const targetVal = Math.max(1, Math.round(Number(achForm.conditionValue) || 1));
    const payload = {
      name: achForm.name.trim(),
      slug: achForm.slug.trim().toLowerCase().replace(/\s+/g, '-'),
      description: achForm.description.trim(),
      experience: Math.max(1, Math.round(Number(achForm.experience) || 20)),
      conditionType: achForm.conditionType,
      conditionValue: targetVal,
      isActive: true
    };

    try {
      if (editingAchId) {
        await adminApi.updateAchievement(editingAchId, payload);
        setActionMsg(`Logro "${payload.name}" actualizado.`);
      } else {
        await adminApi.createAchievement(payload);
        setActionMsg(`Logro "${payload.name}" registrado con desbloqueo automático.`);
      }
      cancelEditAchievement();
      loadSectionData();
    } catch (err) {
      setActionMsg(`Error: ${err.message}`);
    }
  };

  const executeToggleAchievement = async (a) => {
    try {
      await adminApi.updateAchievement(a.id, { isActive: !a.isActive });
      setActionMsg(`Logro ${a.name} ${!a.isActive ? 'activado' : 'desactivado'}.`);
      loadSectionData();
    } catch (err) {
      setActionMsg(`Error: ${err.message}`);
    }
  };

  const handleToggleAchievement = (a) => {
    if (a.isActive) {
      askConfirm(
        `Desactivar logro "${a.name}"`,
        'Los usuarios dejarán de desbloquear este logro automáticamente mientras esté inactivo. ¿Deseas continuar?',
        () => executeToggleAchievement(a)
      );
    } else {
      executeToggleAchievement(a);
    }
  };

  const formatConditionLabel = (a) => {
    if (!a.conditionType || !a.conditionValue) return 'Desbloqueo manual';
    if (a.conditionType === 'distinct_rocks') {
      return `Al descubrir ${a.conditionValue} roca(s) distinta(s)`;
    }
    if (a.conditionType === 'total_recognitions') {
      return `Al completar ${a.conditionValue} escaneo(s) en total`;
    }
    return `${a.conditionType}: ${a.conditionValue}`;
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.navBar}>
        {[
          ['stats', 'Supervisión'],
          ['users', 'Usuarios'],
          ['catalog', 'Catálogo'],
          ['achievements', 'Logros']
        ].map(([key, label]) => (
          <TouchableOpacity
            key={key}
            onPress={() => {
              setActionMsg('');
              setTab(key);
            }}
            style={[styles.navTab, tab === key && styles.navTabActive]}
            accessibilityRole="tab"
            accessibilityLabel={`Sección ${label}`}
            accessibilityState={{ selected: tab === key }}
          >
            <Text style={[styles.navTabText, tab === key && styles.navTabTextActive]}>
              {label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {actionMsg ? (
        <View style={styles.msgBanner} accessibilityRole="alert">
          <Text style={styles.msgText}>{actionMsg}</Text>
        </View>
      ) : null}

      {loading ? (
        <LoadingState message="Cargando panel de administración..." />
      ) : error ? (
        <ErrorState message={error} onRetry={loadSectionData} />
      ) : (
        <ScrollView
          ref={scrollRef}
          contentContainerStyle={{ padding: SPACING.md, paddingBottom: SPACING.xl }}
          keyboardShouldPersistTaps="handled"
        >
          {tab === 'stats' && (
            <AdminStatsTab
              stats={stats}
              recognitions={recognitions}
              feedbacks={feedbacks}
            />
          )}

          {tab === 'users' && (
            <AdminUsersTab
              users={users}
              roles={roles}
              editingUser={editingUser}
              userForm={userForm}
              setUserForm={setUserForm}
              onSaveUserEdit={handleSaveUserEdit}
              onCancelEditUser={() => setEditingUser(null)}
              inspectedUser={inspectedUser}
              inspectedData={inspectedData}
              onCloseInspect={() => setInspectedUser(null)}
              onChangeUserRole={handleChangeUserRole}
              onStartEditUser={startEditUser}
              onInspectUser={handleInspectUser}
              onToggleUserStatus={handleToggleUserStatus}
            />
          )}

          {tab === 'catalog' && (
            <AdminCatalogTab
              rocks={rocks}
              types={types}
              categories={categories}
              editingRockId={editingRockId}
              rockForm={rockForm}
              setRockForm={setRockForm}
              onSaveRock={handleSaveRock}
              onCancelEditRock={cancelEditRock}
              onStartEditRock={startEditRock}
              onDeleteRock={handleDeleteRock}
              newTypeName={newTypeName}
              setNewTypeName={setNewTypeName}
              onCreateType={handleCreateType}
              onDeleteType={handleDeleteType}
              newCatName={newCatName}
              setNewCatName={setNewCatName}
              newCatDesc={newCatDesc}
              setNewCatDesc={setNewCatDesc}
              onCreateCategory={handleCreateCategory}
              onDeleteCategory={handleDeleteCategory}
            />
          )}

          {tab === 'achievements' && (
            <AdminAchievementsTab
              achievements={achievements}
              editingAchId={editingAchId}
              achForm={achForm}
              setAchForm={setAchForm}
              onSaveAchievement={handleSaveAchievement}
              onCancelEditAchievement={cancelEditAchievement}
              onStartEditAchievement={startEditAchievement}
              onToggleAchievement={handleToggleAchievement}
              formatConditionLabel={formatConditionLabel}
            />
          )}
        </ScrollView>
      )}

      <ConfirmModal
        visible={confirmState.visible}
        title={confirmState.title}
        message={confirmState.message}
        onConfirm={confirmState.onConfirm}
        onCancel={() => setConfirmState((prev) => ({ ...prev, visible: false }))}
      />
    </KeyboardAvoidingView>
  );
}