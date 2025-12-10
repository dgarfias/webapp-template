<script lang="ts">
	import { env } from '$env/dynamic/public';
	import TrendingUp from '@lucide/svelte/icons/trending-up';
	import Users from '@lucide/svelte/icons/users';
	import DollarSign from '@lucide/svelte/icons/dollar-sign';
	import Activity from '@lucide/svelte/icons/activity';
	import Calendar from '@lucide/svelte/icons/calendar';
	import ArrowRight from '@lucide/svelte/icons/arrow-right';

	const appName = env.PUBLIC_APP_NAME || 'Generic App';

	const stats = [
		{ title: 'Total Revenue', value: '$45,231.89', change: '+20.1% from last month', icon: DollarSign, color: 'text-primary' },
		{ title: 'Active Users', value: '+2350', change: '+180.1% from last month', icon: Users, color: 'text-secondary' },
		{ title: 'Sales', value: '+12,234', change: '+19% from last month', icon: TrendingUp, color: 'text-accent' },
		{ title: 'Active Now', value: '+573', change: '+201 since last hour', icon: Activity, color: 'text-success' }
	];

	const recentActivity = [
		{ user: 'Alice Smith', action: 'deployed new version', project: 'Marketing Site', time: 'Just now' },
		{ user: 'Bob Jones', action: 'updated documentation', project: 'API Docs', time: '2 hours ago' },
		{ user: 'Charlie Brown', action: 'fixed a bug', project: 'Dashboard', time: '5 hours ago' },
		{ user: 'Diana Prince', action: 'created new project', project: 'Mobile App', time: '1 day ago' },
	];
</script>

<div class="flex flex-col gap-8">
	<!-- Welcome Section -->
	<div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
		<div>
			<h1 class="text-3xl font-bold font-heading">Dashboard</h1>
			<p class="text-base-content/60 mt-1">Welcome back! Here's what's happening with {appName} today.</p>
		</div>
		<div class="flex flex-wrap gap-2 sm:gap-3">
			<button class="btn btn-outline gap-2 text-xs sm:text-sm">
				<Calendar class="w-4 h-4" />
				<span class="hidden sm:inline">Oct 20, 2023 - Nov 20, 2023</span>
				<span class="sm:hidden">Date Range</span>
			</button>
			<button class="btn btn-primary gap-2 text-xs sm:text-sm">
				<TrendingUp class="w-4 h-4" />
				<span class="hidden sm:inline">Download Report</span>
				<span class="sm:hidden">Report</span>
			</button>
		</div>
	</div>

	<!-- Stats Grid -->
	<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
		{#each stats as stat}
			<div class="card glass-effect shadow-sm border border-base-content/5 hover:border-primary/20 transition-colors">
				<div class="card-body p-6">
					<div class="flex justify-between items-start">
						<div>
							<p class="text-sm font-medium text-base-content/60">{stat.title}</p>
							<h3 class="text-2xl font-bold font-heading mt-1">{stat.value}</h3>
						</div>
						<div class="p-2 bg-base-200/50 rounded-xl {stat.color}">
							<stat.icon class="w-5 h-5" />
						</div>
					</div>
					<p class="text-xs text-base-content/50 mt-2">{stat.change}</p>
				</div>
			</div>
		{/each}
	</div>

	<!-- Main Content Area -->
	<div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
		<!-- Chart Section (Placeholder) -->
		<div class="card glass-effect shadow-sm border border-base-content/5 lg:col-span-2">
			<div class="card-body p-6">
				<h3 class="text-lg font-bold font-heading mb-4">Revenue Overview</h3>
				<div class="h-64 w-full bg-base-200/30 rounded-xl flex items-center justify-center relative overflow-hidden group">
					<div class="absolute inset-0 flex items-end justify-between px-4 pb-0 opacity-50 group-hover:opacity-100 transition-opacity gap-2">
						{#each Array(12) as _, i}
							<div class="w-full bg-primary/20 hover:bg-primary/40 transition-colors rounded-t-sm" style="height: {Math.random() * 80 + 20}%"></div>
						{/each}
					</div>
					<span class="text-base-content/40 font-medium z-10">Interactive Chart Placeholder</span>
				</div>
			</div>
		</div>

		<!-- Recent Activity -->
		<div class="card glass-effect shadow-sm border border-base-content/5">
			<div class="card-body p-6">
				<h3 class="text-lg font-bold font-heading mb-4">Recent Activity</h3>
				<div class="flex flex-col gap-4">
					{#each recentActivity as activity}
						<div class="flex items-start gap-3 pb-4 border-b border-base-content/5 last:border-0 last:pb-0">
							<div class="avatar placeholder">
								<div class="bg-neutral text-neutral-content rounded-full w-8">
									<span class="text-xs">{activity.user.charAt(0)}</span>
								</div>
							</div>
							<div class="flex-1">
								<p class="text-sm font-medium">
									<span class="font-bold">{activity.user}</span> {activity.action}
								</p>
								<p class="text-xs text-base-content/60 mt-0.5">on <span class="text-primary">{activity.project}</span></p>
							</div>
							<span class="text-xs text-base-content/40 whitespace-nowrap">{activity.time}</span>
						</div>
					{/each}
				</div>
				<button class="btn btn-ghost btn-sm w-full mt-2 gap-2 text-base-content/60 hover:text-primary">
					View All Activity
					<ArrowRight class="w-4 h-4" />
				</button>
			</div>
		</div>
	</div>
</div>
