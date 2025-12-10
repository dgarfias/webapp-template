<script lang="ts">
	import Filter from '@lucide/svelte/icons/filter';
	import Plus from '@lucide/svelte/icons/plus';
	import MoreHorizontal from '@lucide/svelte/icons/more-horizontal';
	import Search from '@lucide/svelte/icons/search';

	const resources = [
		{ id: 1, name: 'Project Alpha', status: 'Active', category: 'Development', date: '2023-10-15' },
		{ id: 2, name: 'Marketing Campaign Q4', status: 'Pending', category: 'Marketing', date: '2023-10-18' },
		{ id: 3, name: 'Server Migration', status: 'Completed', category: 'DevOps', date: '2023-09-30' },
		{ id: 4, name: 'Client Meeting Notes', status: 'Active', category: 'Sales', date: '2023-10-20' },
		{ id: 5, name: 'Design Assets', status: 'Active', category: 'Design', date: '2023-10-12' },
		{ id: 6, name: 'Financial Report', status: 'Draft', category: 'Finance', date: '2023-10-25' },
	];
</script>

<div class="flex flex-col gap-6">
	<div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
		<div>
			<h1 class="text-3xl font-bold font-heading">Resources</h1>
			<p class="text-base-content/60 mt-1">Manage and organize your project resources.</p>
		</div>
		<button class="btn btn-primary">
			<Plus class="w-4 h-4" />
			New Resource
		</button>
	</div>

	<!-- Filters and Search -->
	<div class="card bg-base-100 shadow-sm border border-base-200">
		<div class="card-body p-3 sm:p-4 flex flex-col gap-3 sm:gap-4">
			<div class="relative flex-1">
				<Search class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-base-content/50" />
				<input type="text" placeholder="Search resources..." class="input input-bordered w-full pl-10 text-sm sm:text-base" />
			</div>
			<div class="flex flex-wrap gap-2">
				<select class="select select-bordered flex-1 sm:flex-none sm:w-auto text-sm">
					<option disabled selected>Status</option>
					<option>Active</option>
					<option>Pending</option>
					<option>Completed</option>
				</select>
				<select class="select select-bordered flex-1 sm:flex-none sm:w-auto text-sm">
					<option disabled selected>Category</option>
					<option>Development</option>
					<option>Marketing</option>
					<option>Design</option>
				</select>
				<button class="btn btn-square btn-ghost border border-base-300">
					<Filter class="w-4 h-4" />
				</button>
			</div>
		</div>
	</div>

	<!-- Table -->
	<div class="card bg-base-100 shadow-sm border border-base-200 overflow-hidden">
		<div class="overflow-x-auto">
			<table class="table table-sm sm:table-md lg:table-lg">
				<thead>
					<tr class="bg-base-200/50">
						<th>
							<label>
								<input type="checkbox" class="checkbox checkbox-sm" />
							</label>
						</th>
						<th>Name</th>
						<th>Category</th>
						<th>Status</th>
						<th>Date</th>
						<th class="text-right">Actions</th>
					</tr>
				</thead>
				<tbody>
					{#each resources as resource}
						<tr class="hover">
							<th>
								<label>
									<input type="checkbox" class="checkbox checkbox-sm" />
								</label>
							</th>
							<td>
								<div class="font-bold">{resource.name}</div>
								<div class="text-xs opacity-50">ID: #{resource.id}</div>
							</td>
							<td>
								<span class="badge badge-ghost badge-sm">{resource.category}</span>
							</td>
							<td>
								{#if resource.status === 'Active'}
									<div class="badge badge-success badge-soft gap-2">
										<span class="w-1.5 h-1.5 rounded-full bg-success"></span>
										Active
									</div>
								{:else if resource.status === 'Pending'}
									<div class="badge badge-warning badge-soft gap-2">
										<span class="w-1.5 h-1.5 rounded-full bg-warning"></span>
										Pending
									</div>
								{:else if resource.status === 'Completed'}
									<div class="badge badge-neutral badge-soft gap-2">
										<span class="w-1.5 h-1.5 rounded-full bg-neutral"></span>
										Completed
									</div>
								{:else}
									<div class="badge badge-ghost badge-soft">{resource.status}</div>
								{/if}
							</td>
							<td class="text-base-content/70 font-mono text-sm">{resource.date}</td>
							<td class="text-right">
								<button class="btn btn-ghost btn-xs">
									<MoreHorizontal class="w-4 h-4" />
								</button>
							</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
		<div class="p-4 border-t border-base-200 flex justify-center">
			<div class="join">
				<button class="join-item btn btn-sm">1</button>
				<button class="join-item btn btn-sm btn-active">2</button>
				<button class="join-item btn btn-sm">3</button>
				<button class="join-item btn btn-sm">4</button>
			</div>
		</div>
	</div>
</div>

