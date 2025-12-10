<script lang="ts">
	import Save from '@lucide/svelte/icons/save';
	import Globe from '@lucide/svelte/icons/globe';
	import Bell from '@lucide/svelte/icons/bell';
	import Shield from '@lucide/svelte/icons/shield';
</script>

<div class="max-w-4xl mx-auto w-full flex flex-col gap-6 sm:gap-8">
	<div>
		<h1 class="text-2xl sm:text-3xl font-bold font-heading">General Settings</h1>
		<p class="text-base-content/60 mt-1 text-sm sm:text-base">Configure global application settings.</p>
	</div>

	<div class="grid gap-4 sm:gap-6">
		<!-- Site Information -->
		<div class="card bg-base-100 shadow-sm border border-base-200">
			<div class="px-4 sm:px-6 py-3 sm:py-4 border-b border-base-200 bg-base-200/20 flex items-center gap-3">
				<Globe class="w-5 h-5 text-primary shrink-0" />
				<div>
					<h2 class="font-semibold text-sm sm:text-base">Site Information</h2>
					<p class="text-xs text-base-content/60">Basic information about your application instance.</p>
				</div>
			</div>
			<div class="card-body p-4 sm:p-6 gap-4 sm:gap-6">
				<div class="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
					<div class="form-control w-full">
						<label class="label">
							<span class="label-text font-medium">Site Name</span>
						</label>
						<input type="text" placeholder="My Generic App" class="input input-bordered w-full" value="Generic App" />
					</div>
					<div class="form-control w-full">
						<label class="label">
							<span class="label-text font-medium">Support Email</span>
						</label>
						<input type="email" placeholder="support@example.com" class="input input-bordered w-full" />
					</div>
				</div>
				<div class="form-control">
					<label class="label">
						<span class="label-text font-medium">Description</span>
					</label>
					<textarea class="textarea textarea-bordered h-24" placeholder="Enter site description..."></textarea>
				</div>
			</div>
		</div>

		<!-- Notifications -->
		<div class="card bg-base-100 shadow-sm border border-base-200">
			<div class="px-4 sm:px-6 py-3 sm:py-4 border-b border-base-200 bg-base-200/20 flex items-center gap-3">
				<Bell class="w-5 h-5 text-secondary shrink-0" />
				<div>
					<h2 class="font-semibold text-sm sm:text-base">Notifications</h2>
					<p class="text-xs text-base-content/60">Manage how you receive updates.</p>
				</div>
			</div>
			<div class="card-body p-4 sm:p-6">
				<div class="flex flex-col gap-4">
					<div class="form-control">
						<label class="label cursor-pointer justify-start gap-4">
							<input type="checkbox" class="toggle toggle-primary" checked />
							<span class="label-text font-medium">Enable Email Notifications</span>
						</label>
					</div>
					<div class="form-control">
						<label class="label cursor-pointer justify-start gap-4">
							<input type="checkbox" class="toggle toggle-primary" />
							<span class="label-text font-medium">Enable Push Notifications</span>
						</label>
					</div>
					<div class="form-control">
						<label class="label cursor-pointer justify-start gap-4">
							<input type="checkbox" class="toggle toggle-primary" checked />
							<span class="label-text font-medium">Weekly Digest</span>
						</label>
					</div>
				</div>
			</div>
		</div>

		<!-- Security & Privacy -->
		<div class="card bg-base-100 shadow-sm border border-base-200">
			<div class="px-4 sm:px-6 py-3 sm:py-4 border-b border-base-200 bg-base-200/20 flex items-center gap-3">
				<Shield class="w-5 h-5 text-accent shrink-0" />
				<div>
					<h2 class="font-semibold text-sm sm:text-base">Privacy & Access</h2>
					<p class="text-xs text-base-content/60">Control visibility and access settings.</p>
				</div>
			</div>
			<div class="card-body p-4 sm:p-6 gap-4 sm:gap-6">
				<div class="form-control">
					<label class="label">
						<span class="label-text font-medium">Visibility</span>
					</label>
					<select class="select select-bordered w-full max-w-xs">
						<option>Public</option>
						<option selected>Private (Invite Only)</option>
						<option>Organization Only</option>
					</select>
				</div>
				<div class="alert alert-warning text-sm">
					<Shield class="w-4 h-4" />
					<span>Changing visibility to Public will make all resources accessible to anyone with the link.</span>
				</div>
			</div>
		</div>

		<div class="flex justify-end pt-4">
			<button class="btn btn-primary px-8">
				<Save class="w-4 h-4" />
				Save Changes
			</button>
		</div>
	</div>
</div>

