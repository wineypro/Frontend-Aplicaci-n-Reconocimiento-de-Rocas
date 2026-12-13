import { StyleSheet } from 'react-native';
import { COLORS, SPACING, MIN_TOUCH_SIZE } from '../../theme/theme';

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  navBar: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingHorizontal: SPACING.xs
  },
  navTab: {
    flex: 1,
    minHeight: MIN_TOUCH_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 3,
    borderBottomColor: 'transparent'
  },
  navTabActive: { borderBottomColor: COLORS.primary },
  navTabText: { fontSize: 13, fontWeight: '700', color: COLORS.textSecondary },
  navTabTextActive: { color: COLORS.primary },
  msgBanner: {
    backgroundColor: COLORS.surfaceAlt,
    padding: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border
  },
  msgText: { fontSize: 13, fontWeight: '700', color: COLORS.text, textAlign: 'center' },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border
  },
  sectionTitle: { fontSize: 17, fontWeight: '800', color: COLORS.text, marginBottom: 8 },
  subTitle: { fontSize: 14, fontWeight: '700', color: COLORS.textSecondary },
  fieldLabel: { fontSize: 13, fontWeight: '700', color: COLORS.text, marginTop: 4, marginBottom: 6 },
  statLine: { fontSize: 15, color: COLORS.text, marginBottom: 4 },
  itemLine: { fontSize: 14, color: COLORS.text, marginTop: 2 },
  bold: { fontWeight: '800', color: COLORS.primary },
  rowItem: {
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.surfaceAlt
  },
  rowBetween: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: SPACING.xs,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.surfaceAlt
  },
  rowInfo: { flex: 1, minWidth: 180 },
  rowActions: { flexDirection: 'row', gap: 6 },
  rowTitle: { fontSize: 14, fontWeight: '700', color: COLORS.text },
  rowSub: { fontSize: 12, color: COLORS.textSecondary, marginTop: 2 },
  userBox: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border
  },
  roleChips: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 4, marginBottom: 8 },
  smallChip: {
    minHeight: MIN_TOUCH_SIZE,
    justifyContent: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: COLORS.surfaceAlt,
    borderRadius: 12,
    marginRight: 6,
    marginBottom: 6
  },
  smallChipActive: { backgroundColor: COLORS.primary },
  smallChipText: { fontSize: 12, fontWeight: '700', color: COLORS.text },
  delBtn: {
    minHeight: MIN_TOUCH_SIZE,
    justifyContent: 'center',
    backgroundColor: COLORS.dangerBg || '#F8D7DA',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8
  },
  delBtnText: { color: COLORS.danger, fontSize: 12, fontWeight: '700' },
  toggleBtn: {
    minHeight: MIN_TOUCH_SIZE,
    justifyContent: 'center',
    backgroundColor: COLORS.surfaceAlt,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8
  },
  toggleBtnText: { color: COLORS.primary, fontSize: 12, fontWeight: '700' }
});