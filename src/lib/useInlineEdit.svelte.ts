// The ".svelte.ts" extension is required so we can use runes ($state, $derived) outside a component.
export function useInlineEdit<T extends Record<string, any>>(
  initial: T,
  onSave: (value: T) => Promise<void> | void
) {
  // draft: a reactive, deep copy the form edits
  const draft = $state<T>(structuredClone(initial));
  // original: the last saved version, so we can revert. Also reactive so isDirty updates.
  let original = $state<T>(structuredClone(initial));

    // a plain function: calling it in the template reads draft/original, so Svelte still tracks them
  const isDirty = () => JSON.stringify(draft) !== JSON.stringify(original);

  async function save() {
    // $state.snapshot turns the reactive proxy back into a plain object
    const snapshot = $state.snapshot(draft) as T;
    await onSave(snapshot);
    original = structuredClone(snapshot);
  }

  function cancel() {
    // mutate draft in place (don't reassign it) so components bound to it stay connected
    Object.assign(draft, $state.snapshot(original));
  }

  function reset(newValue: T) {
    Object.assign(draft, structuredClone(newValue));
    original = structuredClone(newValue);
  }

  return {
    draft,
    isDirty,
    save,
    cancel,
    reset,
  };
}
