<script>
	import { goto } from '$app/navigation';

	let username = $state('');
	let password = $state('');
	let error = $state('');
	let loading = $state(false);

	const login = async () => {
		error = '';
		loading = true;

		const response = await fetch('/api/login', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ username, password })
		});

		if (response.status === 200) {
			goto('/diary');
		} else {
			error = 'Forkert brugernavn eller adgangskode';
		}

		loading = false;
	};
</script>

<main class="page">
	<section class="login-card">
		<h1>KOL Monitorering</h1>
		<p class="intro">
			Log ind for at registrere dine daglige symptomer og målinger.
		</p>

		<label>
			Brugernavn
			<input bind:value={username} placeholder="Indtast brugernavn" />
		</label>

		<label>
			Adgangskode
			<input bind:value={password} type="password" placeholder="Indtast adgangskode" />
		</label>

		{#if error}
			<p class="error">{error}</p>
		{/if}

		<button onclick={login} disabled={loading}>
			{loading ? 'Logger ind...' : 'Log ind'}
		</button>

		<p class="signup-text">
			Har du ikke en bruger?
			<a href="/admin">Opret bruger her</a>
		</p>
	</section>
</main>

<style>
	.page {
		min-height: 100vh;
		display: flex;
		align-items: center;
		justify-content: center;
		background: #aeccf8ff;
		font-family: Arial, sans-serif;
		padding: 24px;
	}

	.login-card {
		width: 100%;
		max-width: 420px;
		background: white;
		border: 1px solid #6c77f1ff;
		border-radius: 14px;
		padding: 32px;
		box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08);
	}

	h1 {
		margin-bottom: 8px;
	}

	.intro {
		color: #555;
		margin-bottom: 24px;
	}

	label {
		display: flex;
		flex-direction: column;
		font-weight: bold;
		margin-bottom: 16px;
	}

	input {
		margin-top: 6px;
		padding: 12px;
		border: 1px solid #bbb;
		border-radius: 8px;
		font-size: 16px;
	}

	button {
		width: 100%;
		background: #111;
		color: white;
		border: none;
		border-radius: 8px;
		padding: 12px;
		font-size: 16px;
		cursor: pointer;
		margin-top: 8px;
	}

	button:hover {
		background: #333;
	}

	button:disabled {
		opacity: 0.7;
		cursor: not-allowed;
	}

	.error {
		background: #ffe5e5;
		color: #b00020;
		padding: 10px;
		border-radius: 8px;
		font-weight: bold;
	}

	.signup-text {
		text-align: center;
		margin-top: 20px;
		color: #555;
	}

	a {
		color: #111;
		font-weight: bold;
	}
</style>