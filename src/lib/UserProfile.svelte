<script lang="ts">
  import InlineField from "./InlineField.svelte";
  import { useInlineEdit } from "./useInlineEdit.svelte";

  type User = { name: string; email: string; bio: string };

  const user: User = {
    name: "Jane Doe",
    email: "jane@example.com",
    bio: "Frontend developer who loves Svelte.",
  };

  async function saveProfile(updated: User) {
    // short delay to simulate server latency
    await new Promise((r) => setTimeout(r, 500));
    Object.assign(user, updated);
    console.log("Profile saved:", user);
  }

  const edit = useInlineEdit(user, saveProfile);
</script>

<section class="profile">
  <h2>User Profile</h2>

  <InlineField label="Name" bind:value={edit.draft.name} />
  <InlineField label="Email" type="email" bind:value={edit.draft.email} />
  <InlineField label="Bio" type="textarea" bind:value={edit.draft.bio} />

  {#if edit.isDirty()}
    <div class="actions">
      <button class="save" onclick={edit.save}>Save</button>
      <button class="cancel" onclick={edit.cancel}>Cancel</button>
    </div>
  {/if}
</section>

<style>
  .profile {
    max-width: 400px;
    margin: 2rem auto;
    padding: 1.5rem;
    border: 1px solid #ccc;
    border-radius: 8px;
  }
  .actions {
    display: flex;
    gap: 0.5rem;
    justify-content: flex-end;
  }
  .actions button {
    padding: 0.5rem 1rem;
    border-radius: 4px;
    border: 1px solid #999;
    cursor: pointer;
    font: inherit;
  }
  .save {
    background: #ff3e00;
    color: white;
    border-color: #ff3e00;
  }
</style>
