const validateTask = (text, todoList, currentId = null) => {
  const trimmed = text.trim();

  if (!trimmed) return "Task is required";
  if (trimmed.length < 3) return "Enter at least 3 characters";
  if (trimmed.length > 100) return "Task cannot exceed 100 characters";
  if (!/[a-zA-Z]/.test(trimmed)) return "Task must contain letters";

  const isDuplicate = todoList.some(
    (todo) =>
      todo.text.toLowerCase() === trimmed.toLowerCase() &&
      todo.id !== currentId // skip self if editing
  );
  if (isDuplicate) return "Task already exists";

  return null; // No error
};

export default validateTask;
