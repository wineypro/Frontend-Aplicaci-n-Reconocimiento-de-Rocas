import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { AppButton, FormField } from '../../components/UI';
import { COLORS } from '../../theme/theme';
import { styles } from './adminStyles';

export default function AdminAchievementsTab({
  achievements,
  editingAchId,
  achForm,
  setAchForm,
  onSaveAchievement,
  onCancelEditAchievement,
  onStartEditAchievement,
  onToggleAchievement,
  formatConditionLabel
}) {
  return (
    <>
      <View
        style={[
          styles.card,
          editingAchId && { borderColor: COLORS.secondary, borderWidth: 2 }
        ]}
      >
        <Text style={styles.sectionTitle}>
          {editingAchId ? 'Editar Logro' : 'Crear Nuevo Logro'}
        </Text>
        <FormField
          label="Nombre del logro *"
          value={achForm.name}
          onChangeText={(v) => setAchForm({ ...achForm, name: v })}
          placeholder="ej. Coleccionista Experto"
        />
        <FormField
          label="Identificador único (slug) *"
          value={achForm.slug}
          onChangeText={(v) => setAchForm({ ...achForm, slug: v })}
          placeholder="ej. coleccionista-experto"
        />
        <FormField
          label="Descripción *"
          value={achForm.description}
          onChangeText={(v) => setAchForm({ ...achForm, description: v })}
          placeholder="Descubre 10 especímenes distintos"
        />

        <Text style={styles.fieldLabel}>Regla automática de desbloqueo *</Text>
        <View style={styles.roleChips}>
          {[
            ['distinct_rocks', 'Rocas distintas descubiertas'],
            ['total_recognitions', 'Total de escaneos realizados']
          ].map(([condKey, condLabel]) => (
            <TouchableOpacity
              key={condKey}
              onPress={() => setAchForm({ ...achForm, conditionType: condKey })}
              accessibilityRole="button"
              accessibilityLabel={`Seleccionar regla ${condLabel}`}
              accessibilityState={{ selected: achForm.conditionType === condKey }}
              style={[
                styles.smallChip,
                achForm.conditionType === condKey && styles.smallChipActive
              ]}
            >
              <Text
                style={[
                  styles.smallChipText,
                  achForm.conditionType === condKey && { color: '#FFF' }
                ]}
              >
                {condLabel}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ flexDirection: 'row', gap: 8, marginTop: 4 }}>
          <View style={{ flex: 1 }}>
            <FormField
              label="Meta numérica para desbloquear *"
              value={achForm.conditionValue}
              onChangeText={(v) => setAchForm({ ...achForm, conditionValue: v })}
              keyboardType="numeric"
              placeholder="5"
            />
          </View>
          <View style={{ flex: 1 }}>
            <FormField
              label="Puntos de Experiencia (XP) *"
              value={achForm.experience}
              onChangeText={(v) => setAchForm({ ...achForm, experience: v })}
              keyboardType="numeric"
              placeholder="20"
            />
          </View>
        </View>

        <View style={{ flexDirection: 'row', gap: 8 }}>
          <AppButton
            title={editingAchId ? 'Guardar Cambios' : 'Registrar Logro'}
            onPress={onSaveAchievement}
            style={{ flex: 1 }}
          />
          {editingAchId ? (
            <AppButton
              title="Cancelar"
              variant="outline"
              onPress={onCancelEditAchievement}
              style={{ flex: 1 }}
            />
          ) : null}
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Logros del Sistema ({achievements.length})</Text>
        {achievements.map((a) => (
          <View key={a.id} style={styles.rowBetween}>
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle}>
                {a.name} ({a.isActive ? 'Activo' : 'Inactivo'}) - +{a.experience || 0} XP
              </Text>
              <Text style={styles.rowSub}>{a.description}</Text>
              <Text style={[styles.rowSub, { color: COLORS.primary, fontWeight: '700' }]}>
                Condición: {formatConditionLabel(a)}
              </Text>
            </View>
            <View style={styles.rowActions}>
              <TouchableOpacity
                onPress={() => onStartEditAchievement(a)}
                style={styles.toggleBtn}
                accessibilityRole="button"
                accessibilityLabel={`Editar logro ${a.name}`}
              >
                <Text style={styles.toggleBtnText}>Editar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => onToggleAchievement(a)}
                accessibilityRole="button"
                accessibilityLabel={`${a.isActive ? 'Desactivar' : 'Activar'} logro ${a.name}`}
                style={[
                  styles.toggleBtn,
                  !a.isActive && { backgroundColor: COLORS.successBg || '#D4EDDA' }
                ]}
              >
                <Text style={styles.toggleBtnText}>
                  {a.isActive ? 'Desactivar' : 'Activar'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </View>
    </>
  );
}