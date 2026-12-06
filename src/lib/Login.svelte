<script lang="ts">
  let email = $state("");
  let password = $state("");
  let errors = $state<string[]>([]);

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function loginHandler(e: SubmitEvent) {
    e.preventDefault(); // stop the page from reloading
    errors = [];

    if (!emailPattern.test(email)) {
      errors.push("Please enter a valid email address.");
    }
    if (password.length < 6) {
      errors.push("Password must be at least 6 characters long.");
    }

    if (errors.length === 0) {
      console.log("Logging in with:", email);
    }
  }
</script>

<form onsubmit={loginHandler} novalidate>
  <h2>Log In</h2>

  <label for="email">Email</label>
  <input id="email" type="email" bind:value={email} autocomplete="email" />

  <label for="password">Password</label>
  <input
    id="password"
    type="password"
    bind:value={password}
    autocomplete="current-password"
  />

  <button type="submit">Log In</button>

  {#if errors.length > 0}
    <ul class="errors" role="alert">
      {#each errors as error}
        <li>{error}</li>
      {/each}
    </ul>
  {/if}
</form>

<style>
  form {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    max-width: 320px;
    margin: 1rem auto;
    padding: 1.5rem;
    border: 1px solid #ccc;
    border-radius: 8px;
    text-align: left;
  }
  h2 {
    margin: 0 0 0.5rem;
  }
  label {
    font-weight: 600;
    font-size: 0.9rem;
  }
  input {
    padding: 0.5rem;
    border: 1px solid #999;
    border-radius: 4px;
    font-size: 1rem;
  }
  button {
    margin-top: 0.75rem;
    padding: 0.6rem;
    border: none;
    border-radius: 4px;
    background: #ff3e00;
    color: white;
    font-size: 1rem;
    cursor: pointer;
  }
  button:hover {
    background: #d93500;
  }
  .errors {
    margin: 0.5rem 0 0;
    padding-left: 1.2rem;
    color: #c00;
    font-size: 0.9rem;
  }
</style>
