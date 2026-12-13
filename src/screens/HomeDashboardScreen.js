import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { ConfirmModal } from '../components/UI';
import { COLORS, SPACING, MIN_TOUCH_SIZE } from '../theme/theme';

export default function HomeDashboardScreen({ navigation }) {
  const { user, isGuest, isAdmin, guestInfo, logout } = useAuth();
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const menuItems = [
    { title: 'Catálogo', icon: 'book', route: 'CatalogList' },
    { title: 'Reconocer', icon: 'camera', route: 'Recognition' },
    { title: 'Colección', icon: 'briefcase', route: 'Collection' },
    { title: 'Progreso', icon: 'award', route: 'Progress' },
  ];

  if (isAdmin) {
    menuItems.push({ title: 'Admin', icon: 'settings', route: 'Admin' });
  }

  const handleConfirmLogout = async () => {
    setShowLogoutModal(false);
    await logout();
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <View style={styles.headerInfo}>
          <Text style={styles.greeting} numberOfLines={1}>
            Hola, {isGuest ? 'Explorador' : user?.userName}
          </Text>
          <Text style={styles.subGreeting}>
            {isGuest
              ? `Invitado (${guestInfo?.remaining ?? 10}/10 disponibles)`
              : `Cuenta: ${user?.role?.name || 'Explorador'}`}
          </Text>
        </View>
        <TouchableOpacity
          onPress={() => setShowLogoutModal(true)}
          style={styles.logoutBtn}
          accessibilityRole="button"
          accessibilityLabel={isGuest ? 'Salir del modo invitado' : 'Cerrar sesión'}
        >
          <Feather name="log-out" size={18} color={COLORS.danger} style={{ marginRight: 6 }} />
          <Text style={styles.logoutBtnText}>{isGuest ? 'Salir' : 'Cerrar sesión'}</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.heroBox}>
          <Feather name="hexagon" size={60} color={COLORS.primary} style={{ opacity: 0.8 }} />
          <Text style={styles.title}>GeoDex Mobile</Text>
          <Text style={styles.subtitle}>Selecciona una herramienta</Text>
        </View>

        <View style={styles.grid}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.menuCard}
              onPress={() => navigation.navigate(item.route)}
              accessibilityRole="button"
              accessibilityLabel={`Abrir ${item.title}`}
            >
              <View style={styles.iconCircle}>
                <Feather name={item.icon} size={32} color={COLORS.primary} />
              </View>
              <Text style={styles.menuText}>{item.title}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {isGuest && (
          <TouchableOpacity
            style={styles.guestBanner}
            onPress={() => navigation.navigate('GuestUpgrade')}
            accessibilityRole="button"
            accessibilityLabel="Guardar progreso de invitado creando una cuenta"
          >
            <Feather name="save" size={20} color="#FFF" style={{ marginRight: 8 }} />
            <Text style={styles.guestText}>Guardar progreso de invitado</Text>
          </TouchableOpacity>
        )}
      </ScrollView>

      <ConfirmModal
        visible={showLogoutModal}
        title={isGuest ? 'Salir del modo invitado' : 'Cerrar sesión'}
        message={
          isGuest
            ? 'Si sales ahora sin guardar tu progreso en una cuenta, los hallazgos de esta sesión temporal se perderán. ¿Deseas salir?'
            : '¿Estás seguro de que deseas cerrar tu sesión actual?'
        }
        confirmLabel={isGuest ? 'Salir' : 'Sí, cerrar sesión'}
        cancelLabel="Cancelar"
        danger={true}
        onCancel={() => setShowLogoutModal(false)}
        onConfirm={handleConfirmLogout}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#E0F7FA' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.sm,
  },
  headerInfo: {
    flex: 1,
    paddingRight: SPACING.sm,
  },
  greeting: { fontSize: 22, fontWeight: '900', color: COLORS.secondary },
  subGreeting: { fontSize: 14, fontWeight: '700', color: COLORS.textSecondary },
  logoutBtn: {
    minHeight: MIN_TOUCH_SIZE,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: COLORS.danger,
  },
  logoutBtnText: {
    color: COLORS.danger,
    fontWeight: '800',
    fontSize: 13,
  },
  container: { padding: SPACING.lg, paddingBottom: SPACING.xl },
  heroBox: { alignItems: 'center', marginBottom: SPACING.xl, marginTop: SPACING.md },
  title: { fontSize: 28, fontWeight: '900', color: COLORS.primary, marginTop: SPACING.sm },
  subtitle: { fontSize: 16, fontWeight: '600', color: COLORS.secondary, marginTop: 4 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  menuCard: {
    width: '48%',
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    padding: SPACING.lg,
    alignItems: 'center',
    marginBottom: SPACING.md,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#F1F8E9',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  menuText: { fontSize: 16, fontWeight: '900', color: COLORS.text },
  guestBanner: {
    flexDirection: 'row',
    backgroundColor: COLORS.guestBadge,
    padding: SPACING.md,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: SPACING.md,
    minHeight: MIN_TOUCH_SIZE,
  },
  guestText: { color: '#FFF', fontSize: 15, fontWeight: '700' },
});