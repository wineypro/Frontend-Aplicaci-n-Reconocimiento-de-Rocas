import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { AppButton, FormField } from '../../components/UI';
import { COLORS, SPACING } from '../../theme/theme';
import { styles } from './adminStyles';

export default function AdminUsersTab({
  users,
  roles,
  editingUser,
  userForm,
  setUserForm,
  onSaveUserEdit,
  onCancelEditUser,
  inspectedUser,
  inspectedData,
  onCloseInspect,
  onChangeUserRole,
  onStartEditUser,
  onInspectUser,
  onToggleUserStatus
}) {
  return (
    <>
      {editingUser ? (
        <View style={[styles.card, { borderColor: COLORS.secondary, borderWidth: 2 }]}>
          <Text style={styles.sectionTitle}>
            Editar Usuario: {editingUser.userName}
          </Text>
          <FormField
            label="Nombre de usuario *"
            value={userForm.userName}
            onChangeText={(v) => setUserForm({ ...userForm, userName: v })}
          />
          <FormField
            label="Correo electrónico *"
            value={userForm.email}
            onChangeText={(v) => setUserForm({ ...userForm, email: v })}
            keyboardType="email-address"
          />
          <FormField
            label="Teléfono (opcional)"
            value={userForm.phone}
            onChangeText={(v) => setUserForm({ ...userForm, phone: v })}
          />
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <AppButton
              title="Guardar Cambios"
              onPress={onSaveUserEdit}
              style={{ flex: 1 }}
            />
            <AppButton
              title="Cancelar"
              variant="outline"
              onPress={onCancelEditUser}
              style={{ flex: 1 }}
            />
          </View>
        </View>
      ) : null}

      {inspectedUser ? (
        <View style={[styles.card, { borderColor: COLORS.primary, borderWidth: 2 }]}>
          <Text style={styles.sectionTitle}>
            Inspección de: {inspectedUser.userName} ({inspectedUser.email})
          </Text>
          <Text style={styles.subTitle}>
            Colección descubierta ({inspectedData.collection.length}):
          </Text>
          {inspectedData.collection.length === 0 ? (
            <Text style={styles.rowSub}>Este usuario aún no tiene rocas en su colección.</Text>
          ) : (
            inspectedData.collection.map((c) => (
              <Text key={c.id || c.rockId} style={styles.itemLine}>
                - {c.rock?.name} - identificada {c.recognitionCount} vez/veces
              </Text>
            ))
          )}

          <Text style={[styles.subTitle, { marginTop: 10 }]}>
            Logros desbloqueados ({inspectedData.achievements.length}):
          </Text>
          {inspectedData.achievements.length === 0 ? (
            <Text style={styles.rowSub}>Este usuario aún no ha desbloqueado logros.</Text>
          ) : (
            inspectedData.achievements.map((a) => (
              <Text key={a.achievementId} style={styles.itemLine}>
                - {a.achievement?.name} (+{a.achievement?.experience || 0} XP)
              </Text>
            ))
          )}
          <AppButton
            title="Cerrar inspección"
            variant="outline"
            onPress={onCloseInspect}
            style={{ marginTop: SPACING.sm }}
          />
        </View>
      ) : null}

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Gestión de Usuarios Registrados</Text>
        {users.map((u) => (
          <View key={u.id} style={styles.userBox}>
            <Text style={styles.rowTitle}>
              {u.userName} ({u.email})
            </Text>
            <Text style={styles.rowSub}>
              Estado: <Text style={styles.bold}>{u.status}</Text>
              {u.phone ? ` - Tel: ${u.phone}` : ''}
            </Text>

            <Text style={[styles.rowSub, { marginTop: 6, fontWeight: '700' }]}>
              Rol asignado:
            </Text>
            <View style={styles.roleChips}>
              {roles.map((r) => (
                <TouchableOpacity
                  key={r.id}
                  onPress={() => onChangeUserRole(u, r.id)}
                  accessibilityRole="button"
                  accessibilityLabel={`Asignar rol ${r.name} a ${u.userName}`}
                  accessibilityState={{ selected: u.roleId === r.id }}
                  style={[
                    styles.smallChip,
                    u.roleId === r.id && styles.smallChipActive
                  ]}
                >
                  <Text
                    style={[
                      styles.smallChipText,
                      u.roleId === r.id && { color: '#FFF' }
                    ]}
                  >
                    {r.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
              <AppButton
                title="Editar Datos"
                variant="secondary"
                onPress={() => onStartEditUser(u)}
                style={{ flex: 1, minWidth: 110 }}
              />
              <AppButton
                title="Ver Colección/Logros"
                variant="outline"
                onPress={() => onInspectUser(u)}
                style={{ flex: 1, minWidth: 140 }}
              />
              <AppButton
                title={u.status === 'active' ? 'Bloquear' : 'Activar'}
                variant={u.status === 'active' ? 'danger' : 'primary'}
                onPress={() => onToggleUserStatus(u)}
                style={{ flex: 1, minWidth: 100 }}
              />
            </View>
          </View>
        ))}
      </View>
    </>
  );
}