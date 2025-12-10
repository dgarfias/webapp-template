<script lang="ts">
	import { enhance } from '$app/forms';
	let { form } = $props();
</script>

<div class="flex min-h-screen items-center justify-center bg-base-200">
	<div class="card w-full max-w-md bg-base-100 shadow-xl">
		<div class="card-body">
			<h2 class="card-title justify-center">Register</h2>
			<form method="POST" use:enhance class="flex flex-col gap-4">
				<label class="form-control w-full">
					<div class="label">
						<span class="label-text">Email</span>
					</div>
					<input name="email" type="email" placeholder="email@example.com" class="input input-bordered w-full" required />
				</label>
				<label class="form-control w-full">
					<div class="label">
						<span class="label-text">Name</span>
					</div>
					<input name="name" type="text" placeholder="Your Name" class="input input-bordered w-full" />
				</label>
				<label class="form-control w-full">
					<div class="label">
						<span class="label-text">Password</span>
					</div>
					<input name="password" type="password" placeholder="********" class="input input-bordered w-full" required />
				</label>

				{#if form?.userExists}
					<div role="alert" class="alert alert-error">
						<span>User already exists.</span>
					</div>
				{/if}
                {#if form?.error}
					<div role="alert" class="alert alert-error">
						<span>{form.error}</span>
					</div>
				{/if}

				<div class="card-actions justify-end mt-4">
					<a href="/login" class="btn btn-ghost">Login</a>
					<button class="btn btn-primary">Register</button>
				</div>
			</form>
		</div>
	</div>
</div>

