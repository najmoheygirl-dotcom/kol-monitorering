<script>
	let username = $state('');
	let password = $state('');
	let loading = $state(false);
	let message = $state('');
	let error = $state('');

	const addUser = async () => {
		if (loading) return;

		message = '';
		error = '';
		loading = true;

		const response = await fetch('/api/user', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ username, password })
		});

		if (response.ok) {
			message = 'Bruger oprettet';
			username = '';
			password = '';
		} else {
			error = 'Brugeren kunne ikke oprettes. Prøv et andet brugernavn.';
		}

		loading = false;
	};
</script>

<main class="page">
	<section class="card">
		<h1>Opret bruger</h1>
		<p class="intro">Opret en ny bruger til KOL-monitoreringssystemet.</p>

		<label>
			Brugernavn
			<input bind:value={username} placeholder="Indtast brugernavn" />
		</label>

		<label>
			Adgangskode
			<input bind:value={password} type="password" placeholder="Indtast adgangskode" />
		</label>

		{#if message}
			<p class="success">{message}</p>
		{/if}

		{#if error}
			<p class="error">{error}</p>
		{/if}

		<button onclick={addUser} disabled={loading}>
			{loading ? 'Opretter...' : 'Opret bruger'}
		</button>

		<a href="/login">Tilbage til login</a>
	</section>
</main>

<style>
	.page {
		min-height: 100vh;
		display: flex;
		align-items: center;
		justify-content: center;
		background: #a9c7f4ff;
		font-family: Arial, sans-serif;
		padding: 24px;
	}

	.card {
		width: 100%;
		max-width: 460px;
		background: white;
		border: 1px solid #ddd;
		border-radius: 14px;
		padding: 32px;
		box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08);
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
		background: #000000ff;
		color: white;
		border: none;
		border-radius: 8px;
		padding: 12px;
		font-size: 16px;
		cursor: pointer;
		margin-top: 8px;
	}

	button:disabled {
		opacity: 0.7;
		cursor: not-allowed;
	}

	.success {
		background: #e8f5e9;
		color: #1b5e20;
		padding: 10px;
		border-radius: 8px;
		font-weight: bold;
	}

	.error {
		background: #ffe5e5;
		color: #b00020;
		padding: 10px;
		border-radius: 8px;
		font-weight: bold;
	}

	a {
		display: block;
		text-align: center;
		margin-top: 20px;
		color: #111;
		font-weight: bold;
	}
</style>