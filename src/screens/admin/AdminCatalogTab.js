import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { AppButton, FormField } from '../../components/UI';
import { COLORS } from '../../theme/theme';
import { styles } from './adminStyles';

export default function AdminCatalogTab({
  rocks,
  types,
  categories,
  editingRockId,
  rockForm,
  setRockForm,
  onSaveRock,
  onCancelEditRock,
  onStartEditRock,
  onDeleteRock,
  newTypeName,
  setNewTypeName,
  onCreateType,
  onDeleteType,
  newCatName,
  setNewCatName,
  newCatDesc,
  setNewCatDesc,
  onCreateCategory,
  onDeleteCategory
}) {
  return (
    <>
      <View
        style={[
          styles.card,
          editingRockId && { borderColor: COLORS.secondary, borderWidth: 2 }
        ]}
      >
        <Text style={styles.sectionTitle}>
          {editingRockId ? 'Editar Roca del Catálogo' : 'Registrar Nueva Roca (Índice Automático)'}
        </Text>
        <FormField
          label="Nombre común *"
          value={rockForm.name}
          onChangeText={(v) => setRockForm({ ...rockForm, name: v })}
          placeholder="ej. Obsidiana"
        />
        <FormField
          label="Nombre científico (único) *"
          value={rockForm.scientificName}
          onChangeText={(v) => setRockForm({ ...rockForm, scientificName: v })}
          placeholder="ej. Obsidian"
        />
        <FormField
          label="Dureza en escala de Mohs (1-10) *"
          value={rockForm.hardness}
          onChangeText={(v) => setRockForm({ ...rockForm, hardness: v })}
          keyboardType="numeric"
          placeholder="6"
        />

        <Text style={styles.fieldLabel}>Tipo Geológico *</Text>
        <View style={styles.roleChips}>
          {types.map((t) => (
            <TouchableOpacity
              key={t.id}
              onPress={() => setRockForm({ ...rockForm, typeId: t.id })}
              accessibilityRole="button"
              accessibilityLabel={`Seleccionar tipo geológico ${t.name}`}
              accessibilityState={{ selected: Number(rockForm.typeId) === Number(t.id) }}
              style={[
                styles.smallChip,
                Number(rockForm.typeId) === Number(t.id) && styles.smallChipActive
              ]}
            >
              <Text
                style={[
                  styles.smallChipText,
                  Number(rockForm.typeId) === Number(t.id) && { color: '#FFF' }
                ]}
              >
                {t.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.fieldLabel}>Categoría *</Text>
        <View style={styles.roleChips}>
          {categories.map((c) => (
            <TouchableOpacity
              key={c.id}
              onPress={() => setRockForm({ ...rockForm, categoryId: c.id })}
              accessibilityRole="button"
              accessibilityLabel={`Seleccionar categoría ${c.name}`}
              accessibilityState={{ selected: Number(rockForm.categoryId) === Number(c.id) }}
              style={[
                styles.smallChip,
                Number(rockForm.categoryId) === Number(c.id) && styles.smallChipActive
              ]}
            >
              <Text
                style={[
                  styles.smallChipText,
                  Number(rockForm.categoryId) === Number(c.id) && { color: '#FFF' }
                ]}
              >
                {c.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <FormField
          label="Composición *"
          value={rockForm.composition}
          onChangeText={(v) => setRockForm({ ...rockForm, composition: v })}
          placeholder="ej. Cuarzo, feldespato y mica"
        />
        <FormField
          label="Ambiente de formación *"
          value={rockForm.environment}
          onChangeText={(v) => setRockForm({ ...rockForm, environment: v })}
          placeholder="ej. Plutónico / Volcánico"
        />
        <FormField
          label="Descripción"
          value={rockForm.description}
          onChangeText={(v) => setRockForm({ ...rockForm, description: v })}
          placeholder="Descripción geológica del espécimen..."
        />

        <View style={{ flexDirection: 'row', gap: 8 }}>
          <AppButton
            title={editingRockId ? 'Guardar Cambios' : 'Crear Roca en Catálogo'}
            onPress={onSaveRock}
            style={{ flex: 1 }}
          />
          {editingRockId ? (
            <AppButton
              title="Cancelar"
              variant="outline"
              onPress={onCancelEditRock}
              style={{ flex: 1 }}
            />
          ) : null}
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Rocas en Catálogo ({rocks.length})</Text>
        {rocks.map((r) => (
          <View key={r.id} style={styles.rowBetween}>
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>
                #{r.index} {r.name} ({r.scientificName})
              </Text>
              <Text style={styles.rowSub}>
                Tipo: {r.type?.name || 'N/A'} - Categoría: {r.category?.name || 'N/A'} - Mohs: {r.hardness}
              </Text>
            </View>
            <View style={styles.rowActions}>
              <TouchableOpacity
                onPress={() => onStartEditRock(r)}
                style={styles.toggleBtn}
                accessibilityRole="button"
                accessibilityLabel={`Editar roca ${r.name}`}
              >
                <Text style={styles.toggleBtnText}>Editar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => onDeleteRock(r)}
                style={styles.delBtn}
                accessibilityRole="button"
                accessibilityLabel={`Eliminar roca ${r.name}`}
              >
                <Text style={styles.delBtnText}>Eliminar</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Tipos de Roca</Text>
        <FormField
          label="Nuevo Tipo"
          value={newTypeName}
          onChangeText={setNewTypeName}
          placeholder="ej. Piroclástica"
        />
        <AppButton title="Añadir Tipo" onPress={onCreateType} />
        {types.map((t) => (
          <View key={t.id} style={styles.rowBetween}>
            <Text style={styles.rowTitle}>{t.name}</Text>
            <TouchableOpacity
              onPress={() => onDeleteType(t)}
              style={styles.delBtn}
              accessibilityRole="button"
              accessibilityLabel={`Eliminar tipo ${t.name}`}
            >
              <Text style={styles.delBtnText}>Eliminar</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Categorías de Roca</Text>
        <FormField
          label="Nombre de Categoría"
          value={newCatName}
          onChangeText={setNewCatName}
          placeholder="ej. No Foliada"
        />
        <FormField
          label="Descripción"
          value={newCatDesc}
          onChangeText={setNewCatDesc}
          placeholder="Rocas metamórficas sin bandas..."
        />
        <AppButton title="Añadir Categoría" onPress={onCreateCategory} />
        {categories.map((c) => (
          <View key={c.id} style={styles.rowBetween}>
            <Text style={styles.rowTitle}>{c.name}</Text>
            <TouchableOpacity
              onPress={() => onDeleteCategory(c)}
              style={styles.delBtn}
              accessibilityRole="button"
              accessibilityLabel={`Eliminar categoría ${c.name}`}
            >
              <Text style={styles.delBtnText}>Eliminar</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </>
  );
}