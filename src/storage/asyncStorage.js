import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEYS = {
  CHILDREN: 'baby-dose.children',
  SELECTED_CHILD_ID: 'baby-dose.selectedChildId',
};

export async function loadChildren() {
  try {
    const value = await AsyncStorage.getItem(STORAGE_KEYS.CHILDREN);
    return value ? JSON.parse(value) : [];
  } catch {
    return [];
  }
}

export async function saveChildren(children) {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.CHILDREN, JSON.stringify(children));
  } catch {}
}

export async function loadSelectedChildId() {
  try {
    return await AsyncStorage.getItem(STORAGE_KEYS.SELECTED_CHILD_ID);
  } catch {
    return null;
  }
}

export async function saveSelectedChildId(id) {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.SELECTED_CHILD_ID, id ?? '');
  } catch {}
}

export async function clearStorage() {
  try {
    await AsyncStorage.multiRemove(Object.values(STORAGE_KEYS));
  } catch {}
}
