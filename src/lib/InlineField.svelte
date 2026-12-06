<script lang="ts">
  let {
    label,
    value = $bindable(),
    type = "text",
  }: {
    label: string;
    value: string;
    type?: "text" | "email" | "number" | "date" | "textarea";
  } = $props();

  let isEditing = $state(false);
  let originalValue = "";
  // $state so Svelte knows when the button element is (re)created
  let buttonRef = $state<HTMLButtonElement | null>(null);

  function startEdit() {
    originalValue = value;
    isEditing = true;
  }

  function commitEdit() {
    if (!isEditing) return; // blur can fire after Esc/Enter already closed the field
    isEditing = false;
    focusButton();
  }

  function cancelEdit() {
    value = originalValue;
    isEditing = false;
    focusButton();
  }

  function focusButton() {
    // wait one tick so the button exists again before focusing it
    queueMicrotask(() => buttonRef?.focus());
  }

  function handleKeydown(e: KeyboardEvent) {
    // in a textarea, Enter should make a new line, not save
    if (e.key === "Enter" && type !== "textarea") {
      e.preventDefault();
      commitEdit();
    }
    if (e.key === "Escape") {
      e.preventDefault();
      cancelEdit();
    }
  }
</script>

<div class="field">
  <div class="label">{label}</div>
  {#if isEditing}
    {#if type === "textarea"}
      <!-- svelte-ignore a11y_autofocus -->
      <textarea
        bind:value
        aria-label={label}
        autofocus
        rows="4"
        onblur={commitEdit}
        onkeydown={handleKeydown}
      ></textarea>
    {:else}
      <!-- svelte-ignore a11y_autofocus -->
      <input
        {type}
        bind:value
        aria-label={label}
        autofocus
        onblur={commitEdit}
        onkeydown={handleKeydown}
      />
    {/if}
  {:else}
    <button
      type="button"
      class="value"
      aria-label={`Edit ${label}`}
      bind:this={buttonRef}
      onclick={startEdit}
    >
      {value || "Click to add…"}
      <span class="hint" aria-hidden="true">✎</span>
    </button>
  {/if}
</div>

<style>
  .field {
    margin-bottom: 1rem;
    text-align: left;
  }
  .label {
    font-size: 0.75rem;
    color: #666;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-bottom: 0.25rem;
  }
  /* make the button look like plain text, but still clearly clickable */
  .value {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    background: none;
    border: 1px dashed transparent;
    border-radius: 4px;
    padding: 0.4rem 0.5rem;
    font: inherit;
    color: inherit;
    text-align: left;
    cursor: pointer;
    white-space: pre-wrap;
  }
  .value:hover,
  .value:focus-visible {
    background: #f5f5f5;
    border-color: #999;
    color: #222;
  }
  .value:focus-visible {
    outline: 2px solid #ff3e00;
    outline-offset: 2px;
  }
  .hint {
    opacity: 0;
    margin-left: 0.5rem;
  }
  .value:hover .hint,
  .value:focus-visible .hint {
    opacity: 1;
  }
  input,
  textarea {
    width: 100%;
    box-sizing: border-box;
    padding: 0.4rem 0.5rem;
    font: inherit;
    border: 1px solid #ff3e00;
    border-radius: 4px;
  }
</style>
