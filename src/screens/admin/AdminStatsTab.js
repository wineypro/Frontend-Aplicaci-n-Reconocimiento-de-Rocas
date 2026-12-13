import React from 'react';
import { View, Text } from 'react-native';
import { SPACING } from '../../theme/theme';
import { styles } from './adminStyles';

export default function AdminStatsTab({ stats, recognitions, feedbacks }) {
  return (
    <>
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Métricas Globales de la Plataforma</Text>
        <Text style={styles.statLine}>
          Usuarios registrados: <Text style={styles.bold}>{stats?.registeredUsers ?? 0}</Text>
        </Text>
        <Text style={styles.statLine}>
          Total de escaneos realizados: <Text style={styles.bold}>{stats?.totalRecognitions ?? 0}</Text>
        </Text>
        <Text style={[styles.subTitle, { marginTop: SPACING.sm }]}>
          Especímenes más escaneados:
        </Text>
        {(stats?.mostRecognizedRocks || []).length === 0 ? (
          <Text style={styles.rowSub}>Aún no hay escaneos registrados.</Text>
        ) : (
          (stats?.mostRecognizedRocks || []).map((r) => (
            <Text key={r.rockId} style={styles.itemLine}>
              - {r.name}: {r.count} escaneo(s)
            </Text>
          ))
        )}
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Últimos Escaneos Globales</Text>
        {recognitions.length === 0 ? (
          <Text style={styles.rowSub}>Sin escaneos recientes.</Text>
        ) : (
          recognitions.map((rec) => (
            <View key={rec.id} style={styles.rowItem}>
              <Text style={styles.rowTitle}>
                #{rec.id} - {rec.rock?.name || rec.result || 'Espécimen'} ({rec.confidence}%)
              </Text>
              <Text style={styles.rowSub}>
                Usuario: {rec.user?.userName || 'Sesión de Invitado'}
              </Text>
            </View>
          ))
        )}
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Retroalimentación de Usuarios (Feedback)</Text>
        {feedbacks.length === 0 ? (
          <Text style={styles.rowSub}>Sin evaluaciones registradas.</Text>
        ) : (
          feedbacks.map((fb) => (
            <View key={fb.id} style={styles.rowItem}>
              <Text style={styles.rowTitle}>
                {fb.isCorrect ? 'Correcto' : 'Incorrecto'} -{' '}
                {fb.analysis?.rock?.name || `Análisis #${fb.analysisId}`}
              </Text>
              <Text style={styles.rowSub}>
                Por {fb.user?.userName || 'Usuario'}: "{fb.comment || 'Sin comentario'}"
              </Text>
            </View>
          ))
        )}
      </View>
    </>
  );
}