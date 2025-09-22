// App configuration constants
export const APP_CONFIG = {
  APP_NAME: 'Todo Kanban Board',
  VERSION: '1.0.0'
};

// Column definitions
export const COLUMNS = [
  { id: 'todo', title: 'To Do', color: 'bg-blue-100' },
  { id: 'inProgress', title: 'In Progress', color: 'bg-yellow-100' },
  { id: 'underReview', title: 'Under Review', color: 'bg-purple-100' },
  { id: 'finished', title: 'Finished', color: 'bg-green-100' }
];

// Priority options
export const PRIORITIES = [
  { value: 'Low', label: 'Low', color: 'bg-green-500', textColor: 'text-green-700' },
  { value: 'Medium', label: 'Medium', color: 'bg-orange-500', textColor: 'text-orange-700' },
  { value: 'Urgent', label: 'Urgent', color: 'bg-red-500', textColor: 'text-red-700' }
];

// Default priority
export const DEFAULT_PRIORITY = 'Medium';

// Default empty state message
export const EMPTY_STATE_MESSAGE = {
  title: 'No todos yet',
  description: 'Click "Add new" to create your first todo item.',
  icon: '📝'
};

// Storage keys for localStorage
export const STORAGE_KEYS = {
  TODOS: 'todoApp_todos',
  USER_PREFERENCES: 'todoApp_userPreferences'
};

// CSS class configurations
export const STYLES = {
  CARD_SHADOW: 'shadow-md hover:shadow-lg',
  BUTTON_PRIMARY: 'bg-blue-600 hover:bg-blue-700 text-white',
  BUTTON_SECONDARY: 'bg-gray-600 hover:bg-gray-700 text-white',
  INPUT_BORDER: 'border-gray-300 focus:border-blue-500',
  DRAG_ACTIVE: 'opacity-50 transform rotate-2'
};