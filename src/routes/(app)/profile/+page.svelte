<script lang="ts">
	import { enhance } from '$app/forms';
	let { data, form } = $props();
	let profile = $derived(data.profile);
</script>

<div class="flex flex-col gap-6 sm:gap-8 max-w-3xl mx-auto w-full">
	<div class="flex items-center justify-between mb-2">
		<h1 class="text-2xl sm:text-3xl font-bold font-heading">Settings</h1>
	</div>

	<!-- Profile Settings Card -->
	<div class="card bg-base-100 shadow-sm border border-base-200 overflow-hidden">
		<div class="px-4 sm:px-6 py-3 sm:py-4 border-b border-base-200 bg-base-200/20">
			<h2 class="card-title text-base sm:text-lg font-semibold m-0">Personal Information</h2>
			<p class="text-xs text-base-content/60 mt-1">Update your personal details here.</p>
		</div>
		
		<div class="card-body p-4 sm:p-6">
			<form method="POST" action="?/updateProfile" use:enhance class="flex flex-col gap-6">
				<div class="grid gap-2">
					<label class="font-medium text-sm text-base-content/80" for="email">Email Address</label>
					<div class="relative">
						<input
							id="email"
							type="text"
							value={profile.email}
							disabled
							class="input input-bordered w-full bg-base-200/50 text-base-content/60 cursor-not-allowed pl-3"
						/>
					</div>
					<div class="text-xs text-base-content/50">Used for account access and notifications.</div>
				</div>
				
				<div class="grid gap-2">
					<label class="font-medium text-sm text-base-content/80" for="name">Display Name</label>
					<input
						id="name"
						name="name"
						type="text"
						value={profile.name}
						placeholder="Enter your name"
						class="input input-bordered w-full focus:input-primary transition-all"
					/>
				</div>

				{#if form?.success}
					<div role="alert" class="alert alert-success text-sm py-3 rounded-lg flex items-center gap-2">
						<svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-5 w-5" fill="none" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
						<span>Profile updated successfully</span>
					</div>
				{/if}
				{#if form?.error}
					<div role="alert" class="alert alert-error text-sm py-3 rounded-lg flex items-center gap-2">
						<svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-5 w-5" fill="none" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
						<span>{form.error}</span>
					</div>
				{/if}

				<div class="card-actions justify-end pt-2">
					<button class="btn btn-primary px-6">Save Changes</button>
				</div>
			</form>
		</div>
	</div>

	<!-- Change Password Card -->
	<div class="card bg-base-100 shadow-sm border border-base-200 overflow-hidden">
		<div class="px-4 sm:px-6 py-3 sm:py-4 border-b border-base-200 bg-base-200/20">
			<h2 class="card-title text-base sm:text-lg font-semibold m-0">Security</h2>
			<p class="text-xs text-base-content/60 mt-1">Manage your password and security settings.</p>
		</div>

		<div class="card-body p-4 sm:p-6">
			<form method="POST" action="?/changePassword" use:enhance class="flex flex-col gap-4 sm:gap-6">
				<div class="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
					<div class="grid gap-2">
						<label class="font-medium text-sm text-base-content/80" for="currentPassword">Current Password</label>
						<input
							id="currentPassword"
							name="currentPassword"
							type="password"
							placeholder="••••••••"
							class="input input-bordered w-full focus:input-primary transition-all"
							required
						/>
					</div>
					<div class="grid gap-2">
						<label class="font-medium text-sm text-base-content/80" for="newPassword">New Password</label>
						<input
							id="newPassword"
							name="newPassword"
							type="password"
							placeholder="••••••••"
							class="input input-bordered w-full focus:input-primary transition-all"
							required
						/>
					</div>
				</div>

				{#if form?.passwordSuccess}
					<div role="alert" class="alert alert-success text-sm py-3 rounded-lg flex items-center gap-2">
						<svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-5 w-5" fill="none" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
						<span>Password updated successfully</span>
					</div>
				{/if}
				{#if form?.passwordError}
					<div role="alert" class="alert alert-error text-sm py-3 rounded-lg flex items-center gap-2">
						<svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-5 w-5" fill="none" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
						<span>{form.passwordError}</span>
					</div>
				{/if}

				<div class="card-actions justify-end pt-2">
					<button class="btn btn-neutral px-6">Update Password</button>
				</div>
			</form>
		</div>
	</div>
</div>
