import { STORAGE_KEYS } from '../constants.js';

// Local storage utilities
export const storage = {
  // Get todos from localStorage or return empty array
  getTodos: () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.TODOS);
      if (stored) {
        const todos = JSON.parse(stored);
        // Convert date strings back to Date objects
        return todos.map(todo => ({
          ...todo,
          createdAt: new Date(todo.createdAt)
        }));
      }
      return [];
    } catch (error) {
      console.error('Error loading todos from storage:', error);
      return [];
    }
  },

  // Save todos to localStorage
  saveTodos: (todos) => {
    try {
      localStorage.setItem(STORAGE_KEYS.TODOS, JSON.stringify(todos));
    } catch (error) {
      console.error('Error saving todos to storage:', error);
    }
  },

  // Clear all todos
  clearTodos: () => {
    try {
      localStorage.removeItem(STORAGE_KEYS.TODOS);
    } catch (error) {
      console.error('Error clearing todos from storage:', error);
    }
  },

  // Get user preferences
  getUserPreferences: () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.USER_PREFERENCES);
      return stored ? JSON.parse(stored) : {
        theme: 'light',
        autoSave: true,
        showCompletedDate: true
      };
    } catch (error) {
      console.error('Error loading user preferences:', error);
      return { theme: 'light', autoSave: true, showCompletedDate: true };
    }
  },

  // Save user preferences
  saveUserPreferences: (preferences) => {
    try {
      localStorage.setItem(STORAGE_KEYS.USER_PREFERENCES, JSON.stringify(preferences));
    } catch (error) {
      console.error('Error saving user preferences:', error);
    }
  }
};

// Generate unique ID
export const generateId = () => {
  return `todo-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

// Validate todo data
export const validateTodo = (todo) => {
  const errors = [];

  if (!todo.title || todo.title.trim().length === 0) {
    errors.push('Title is required');
  }

  if (todo.title && todo.title.trim().length > 100) {
    errors.push('Title must be less than 100 characters');
  }

  if (todo.description && todo.description.length > 500) {
    errors.push('Description must be less than 500 characters');
  }

  if (!['Low', 'Medium', 'Urgent'].includes(todo.priority)) {
    errors.push('Invalid priority value');
  }

  if (!['todo', 'inProgress', 'underReview', 'finished'].includes(todo.column)) {
    errors.push('Invalid column value');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

// Get todo statistics
export const getTodoStats = (todos) => {
  const stats = {
    total: todos.length,
    byColumn: {},
    byPriority: {},
    completed: 0,
    inProgress: 0
  };

  todos.forEach(todo => {
    // Count by column
    stats.byColumn[todo.column] = (stats.byColumn[todo.column] || 0) + 1;

    // Count by priority
    stats.byPriority[todo.priority] = (stats.byPriority[todo.priority] || 0) + 1;

    // Count completed and in progress
    if (todo.column === 'finished') {
      stats.completed++;
    } else if (todo.column === 'inProgress') {
      stats.inProgress++;
    }
  });

  return stats;
};

// Filter and search todos
export const filterTodos = (todos, filters) => {
  return todos.filter(todo => {
    // Text search
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      const matchesTitle = todo.title.toLowerCase().includes(searchTerm);
      const matchesDescription = todo.description.toLowerCase().includes(searchTerm);
      if (!matchesTitle && !matchesDescription) {
        return false;
      }
    }

    // Priority filter
    if (filters.priority && filters.priority !== 'all') {
      if (todo.priority !== filters.priority) {
        return false;
      }
    }

    // Date range filter
    if (filters.dateFrom) {
      if (todo.createdAt < new Date(filters.dateFrom)) {
        return false;
      }
    }

    if (filters.dateTo) {
      if (todo.createdAt > new Date(filters.dateTo)) {
        return false;
      }
    }

    return true;
  });
};

// Export todos as JSON
export const exportTodos = (todos) => {
  const dataStr = JSON.stringify(todos, null, 2);
  const dataBlob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `todos-export-${new Date().toISOString().split('T')[0]}.json`;
  link.click();
  URL.revokeObjectURL(url);
};

// Import todos from JSON
export const importTodos = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const todos = JSON.parse(e.target.result);
        // Validate the imported data
        if (Array.isArray(todos)) {
          const validTodos = todos
            .map(todo => ({
              ...todo,
              createdAt: new Date(todo.createdAt)
            }))
            .filter(todo => validateTodo(todo).isValid);
          resolve(validTodos);
        } else {
          reject(new Error('Invalid file format'));
        }
      } catch {
        reject(new Error('Error parsing JSON file'));
      }
    };
    reader.onerror = () => reject(new Error('Error reading file'));
    reader.readAsText(file);
  });
};