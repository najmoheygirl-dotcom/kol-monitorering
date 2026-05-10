<script>
	import { onMount } from 'svelte';

	let diary = $state([]);
	let title = $state('');
	let content = $state('');
	let spo2 = $state('');
	let pulse = $state('');
	let breathlessness = $state('');
	let cough_mucus = $state('normal');

	const saveDiary = async () => {
		const response = await fetch('/api/diary/self', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({
				title,
				content,
				spo2: Number(spo2),
				pulse: Number(pulse),
				breathlessness: Number(breathlessness),
				cough_mucus
			})
		});

		const data = await response.json();

		if (response.ok) {
			diary.push(data);

			title = '';
			content = '';
			spo2 = '';
			pulse = '';
			breathlessness = '';
			cough_mucus = 'normal';
		}
	};

	const deletePost = async (id) => {
		const response = await fetch('/api/diary/self', {
			method: 'DELETE',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ id })
		});

		if (response.ok) {
			diary = diary.filter((post) => post.id !== id);
		}
	};

	onMount(async () => {
		const res = await fetch('/api/diary/self');
		diary = await res.json();
	});
</script>

<main class="page">
	<section class="hero">
		<h1>KOL Monitorering</h1>
		<p>
			Registrér daglige symptomer og målinger, så forværring kan opdages tidligere.
		</p>
	</section>

	<section class="card">
		<h2>Ny registrering</h2>

		<div class="grid">
			<label>
				Titel
				<input bind:value={title} type="text" placeholder="Fx morgenmåling" />
			</label>

			<label>
				Iltmætning (%)
				<input bind:value={spo2} type="number" placeholder="Fx 94" />
			</label>

			<label>
				Puls
				<input bind:value={pulse} type="number" placeholder="Fx 82" />
			</label>

			<label>
				Åndenød (1-5)
				<input
					bind:value={breathlessness}
					type="number"
					min="1"
					max="5"
					placeholder="Fx 2"
				/>
			</label>

			<label>
				Hoste/slim
				<select bind:value={cough_mucus}>
					<option value="normal">Normal</option>
					<option value="forværret">Forværret</option>
				</select>
			</label>
		</div>

		<label>
			Noter
			<textarea
				bind:value={content}
				placeholder="Skriv korte noter om dagens tilstand"
			></textarea>
		</label>

		<button onclick={saveDiary}>Gem registrering</button>
	</section>

	<section class="history">
		<h2>Tidligere registreringer</h2>

		{#each diary as post}
			<article class="post">
				<div class="post-header">
					<h3>{post.title}</h3>
					<span>{post.created_at}</span>
				</div>

				<div class="measurements">
					<p><strong>Iltmætning:</strong> {post.spo2}%</p>
					<p><strong>Puls:</strong> {post.pulse}</p>
					<p><strong>Åndenød:</strong> {post.breathlessness}/5</p>
					<p><strong>Hoste/slim:</strong> {post.cough_mucus}</p>
				</div>

				<p><strong>Noter:</strong> {post.content}</p>

				{#if post.warning && post.warning !== 'Ingen advarsel'}
					<p class="warning">{post.warning}</p>
				{:else}
					<p class="ok">Ingen advarsel</p>
				{/if}

				<button class="delete-btn" onclick={() => deletePost(post.id)}>
					Slet registrering
				</button>
			</article>
		{/each}
	</section>
</main>

<style>
	.page {
		max-width: 1000px;
		margin: 0 auto;
		padding: 32px;
		font-family: Arial, sans-serif;
		background: #f2f8feff;
		min-height: 100vh;
	}

	.hero {
		margin-bottom: 32px;
		text-align: center;
		padding: 32px;
		background: linear-gradient(to right, #8acbf6ff, #aec9edff);
		border-radius: 16px;
		box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
	}

	.hero h1 {
		font-size: 42px;
		margin-bottom: 12px;
		color: #0f172a;
	}

	.hero p {
		color: #334155;
		font-size: 18px;
		max-width: 700px;
		margin: 0 auto;
	}

	.card,
	.post {
		background: #e0f2fe;
		border: 1px solid #ddd;
		border-radius: 14px;
		padding: 24px;
		margin-bottom: 24px;
		box-shadow: 0 4px 14px rgba(0, 0, 0, 0.06);
	}

	.card h2,
	.history h2 {
		margin-bottom: 20px;
		color: #0f172a;
	}

	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
		gap: 16px;
		margin-bottom: 16px;
	}

	label {
		display: flex;
		flex-direction: column;
		font-weight: bold;
		color: #1e293b;
		margin-bottom: 12px;
	}

	input,
	select,
	textarea {
		margin-top: 6px;
		padding: 12px;
		border: 1px solid #cbd5e1;
		border-radius: 10px;
		font-size: 16px;
		background: white;
	}

	input:focus,
	select:focus,
	textarea:focus {
		outline: none;
		border-color: #2563eb;
		box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
	}

	textarea {
		min-height: 100px;
		resize: vertical;
	}

	button {
		background: #2563eb;
		color: white;
		border: none;
		border-radius: 10px;
		padding: 12px 18px;
		font-size: 16px;
		cursor: pointer;
		transition: 0.2s ease;
	}

	button:hover {
		background: #1d4ed8;
	}

	.post-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 16px;
		padding-bottom: 12px;
		border-bottom: 1px solid #e2e8f0;
	}

	.post-header h3 {
		margin: 0;
		color: #0f172a;
	}

	.post-header span {
		color: #64748b;
		font-size: 14px;
	}

	.measurements {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
		gap: 10px;
		margin-bottom: 12px;
	}

	.warning {
		background: #fee2e2;
		color: #b91c1c;
		padding: 12px;
		border-radius: 10px;
		font-weight: bold;
		margin-top: 12px;
	}

	.ok {
		background: #dcfce7;
		color: #166534;
		padding: 12px;
		border-radius: 10px;
		font-weight: bold;
		margin-top: 12px;
	}

	.delete-btn {
		margin-top: 16px;
		background: #dc2626;
	}

	.delete-btn:hover {
		background: #b91c1c;
	}
</style>