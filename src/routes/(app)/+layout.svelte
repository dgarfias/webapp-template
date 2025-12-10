<script lang="ts">
	import { page } from '$app/state';
	import Menu from '@lucide/svelte/icons/menu';
	import LogOut from '@lucide/svelte/icons/log-out';
	import User from '@lucide/svelte/icons/user';
	import Home from '@lucide/svelte/icons/home';
	import Moon from '@lucide/svelte/icons/moon';
	import Sun from '@lucide/svelte/icons/sun';
	import LayoutDashboard from '@lucide/svelte/icons/layout-dashboard';
	import Folder from '@lucide/svelte/icons/folder';
	import Settings from '@lucide/svelte/icons/settings';
	import ChevronLeft from '@lucide/svelte/icons/chevron-left';
	import ChevronRight from '@lucide/svelte/icons/chevron-right';
	import PanelLeftClose from '@lucide/svelte/icons/panel-left-close';
	import PanelLeftOpen from '@lucide/svelte/icons/panel-left-open';
	import { onMount } from 'svelte';
	
	let { children, data } = $props();
	let user = $derived(data.user);
	let isSidebarOpen = $state(false);

	// Sidebar Collapse State
	let isSidebarCollapsed = $state(false);

	// Theme handling
	let isDarkMode = $state(false);

	onMount(() => {
		// Initial check
		const currentTheme = document.documentElement.getAttribute('data-theme');
		isDarkMode = currentTheme === 'minty-dark';

		// Load sidebar state - but don't collapse on mobile by default
		if (window.innerWidth >= 1024) {
			const savedSidebarState = localStorage.getItem('sidebar-collapsed');
			if (savedSidebarState) {
				isSidebarCollapsed = savedSidebarState === 'true';
			}
		}

		// Observer for external changes
		const observer = new MutationObserver((mutations) => {
			for (const mutation of mutations) {
				if (mutation.type === 'attributes' && mutation.attributeName === 'data-theme') {
					isDarkMode = document.documentElement.getAttribute('data-theme') === 'minty-dark';
				}
			}
		});
		
		observer.observe(document.documentElement, { attributes: true });
		return () => observer.disconnect();
	});

	function toggleTheme() {
		const newTheme = isDarkMode ? 'minty-light' : 'minty-dark';
		document.documentElement.setAttribute('data-theme', newTheme);
		localStorage.setItem('theme', newTheme);
	}

	function toggleSidebarCollapse() {
		isSidebarCollapsed = !isSidebarCollapsed;
		localStorage.setItem('sidebar-collapsed', String(isSidebarCollapsed));
	}

	function closeDropdown() {
		const elem = document.activeElement as HTMLElement;
		if (elem) {
			elem.blur();
		}
	}
</script>

<div class="min-h-screen bg-base-100 flex flex-col font-sans transition-colors duration-300">
	<!-- Top Navigation Bar -->
	<header class="navbar glass-panel sticky top-0 z-30 h-16 shadow-sm border-b border-base-content/10 px-2 sm:px-4">
		<div class="flex-none flex items-center min-w-0">
			<label for="my-drawer" aria-label="open sidebar" class="btn btn-square btn-ghost lg:hidden mr-1 sm:mr-2">
				<Menu class="w-5 h-5" />
			</label>
			
			<a href="/" class="btn btn-ghost text-lg sm:text-xl font-bold tracking-tight text-primary px-1 sm:px-2 font-heading truncate">
				<span class="hidden sm:inline">GenericApp</span>
				<span class="sm:hidden">GA</span>
			</a>

			<!-- Separator -->
			<div class="hidden lg:block h-6 w-px bg-base-content/10 mx-3"></div>

			<!-- Sidebar Toggle (Desktop) -->
			<button 
				onclick={toggleSidebarCollapse} 
				class="hidden lg:flex btn btn-square btn-ghost btn-sm text-base-content/60 hover:text-primary hover:bg-primary/10 transition-colors"
				aria-label={isSidebarCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
			>
				{#if isSidebarCollapsed}
					<PanelLeftOpen class="w-5 h-5" />
				{:else}
					<PanelLeftClose class="w-5 h-5" />
				{/if}
			</button>

			<!-- Separator -->
			<div class="hidden lg:block h-6 w-px bg-base-content/10 mx-3"></div>
		</div>
		
		<div class="flex-1 px-1 sm:px-2 h-8 flex items-center min-w-0">
			<!-- Breadcrumbs -->
			<div class="text-sm breadcrumbs hidden md:block">
				<ul class="text-base-content/70 font-medium">
					<li>
						<a href="/" class="hover:text-primary transition-colors">App</a>
					</li>
					{#if page.url.pathname !== '/'}
						{#each page.url.pathname.split('/').filter(Boolean) as part}
							<li>
								<span class="capitalize text-base-content">
									{part}
								</span>
							</li>
						{/each}
					{/if}
				</ul>
			</div>
		</div>

		<div class="flex-none gap-1 sm:gap-2">
			<!-- User Menu -->
			<div class="dropdown dropdown-end">
				<div tabindex="0" role="button" class="btn btn-circle avatar online transition-transform active:scale-95">
					<div class="w-8 h-8 sm:w-9 sm:h-9 rounded-full ring-2 ring-primary/20 ring-offset-2 ring-offset-base-100 bg-primary text-primary-content flex items-center justify-center font-bold text-xs sm:text-sm">
						{user.name ? user.name.charAt(0).toUpperCase() : user.email.charAt(0).toUpperCase()}
					</div>
				</div>
				<ul
					tabindex="-1"
					class="menu menu-sm dropdown-content mt-3 z-[1] p-0 shadow-xl glass-panel rounded-xl w-56 sm:w-60 overflow-hidden"
				>
					<li class="px-4 py-3 bg-base-200/30 border-b border-base-200/50">
						<span class="text-xs font-bold uppercase tracking-wider opacity-50 block mb-1">Signed in as</span>
						<span class="font-bold truncate text-base-content block text-xs sm:text-sm">{user.email}</span>
					</li>
					
					<li class="p-0">
						<a href="/profile" onclick={closeDropdown} class="flex items-center gap-3 px-4 py-3 hover:bg-base-200/50 transition-colors font-medium w-full">
							<User class="w-4 h-4" />
							Profile
						</a>
					</li>
					<li class="p-0">
						<button 
							onclick={(e) => { 
								toggleTheme(); 
								closeDropdown(); 
							}} 
							class="flex items-center gap-3 px-4 py-3 w-full text-left hover:bg-base-200/50 transition-colors font-medium cursor-pointer relative z-10"
						>
							{#if isDarkMode}
								<Sun class="w-4 h-4" />
								Switch to Light
							{:else}
								<Moon class="w-4 h-4" />
								Switch to Dark
							{/if}
						</button>
					</li>
					
					<div class="divider my-0 opacity-50"></div>
					
					<li class="p-0">
						<form action="/logout" method="POST" class="w-full m-0 p-0 block">
							<button type="submit" class="flex items-center gap-3 w-full px-4 py-3 text-error hover:bg-error/10 transition-colors font-medium cursor-pointer relative z-10 text-left">
								<LogOut class="w-4 h-4" />
								Logout
							</button>
						</form>
					</li>
				</ul>
			</div>
		</div>
	</header>

	<div class="drawer lg:drawer-open flex-1">
		<input id="my-drawer" type="checkbox" class="drawer-toggle" bind:checked={isSidebarOpen} />
		
		<div class="drawer-content flex flex-col bg-base-100">
			<!-- Main Content -->
			<main class="p-4 sm:p-6 lg:p-8 flex-1 w-full mx-auto animate-fade-in transition-all duration-300">
				{@render children()}
			</main>
		</div>

		<!-- Sidebar -->
		<div class="drawer-side z-20 top-16 lg:top-0 h-[calc(100vh-4rem)] lg:h-auto">
			<label for="my-drawer" aria-label="close sidebar" class="drawer-overlay"></label>
			<aside 
				class="glass-sidebar min-h-full flex flex-col pt-4 transition-all duration-300 ease-in-out overflow-hidden border-r border-base-content/5"
				style="width: {isSidebarCollapsed ? '4.5rem' : '18rem'}"
			>
				<ul class="menu p-2 w-full gap-1 text-base-content font-medium">
					<li class="menu-title text-xs uppercase tracking-wider text-base-content/60 font-bold mb-2 px-4 mt-2 transition-opacity duration-200 {isSidebarCollapsed ? 'opacity-0 h-0 overflow-hidden hidden' : 'opacity-100'}">Navigation</li>
					
					<li>
						<a 
							href="/" 
							class="flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 min-h-[3rem]
							{page.url.pathname === '/' ? 'bg-primary text-primary-content shadow-md' : 'hover:bg-base-content/10'}
							{isSidebarCollapsed ? 'justify-center' : ''}"
							title="Dashboard"
						>
							<LayoutDashboard class="w-5 h-5 shrink-0" />
							<span class="whitespace-nowrap transition-opacity duration-200 {isSidebarCollapsed ? 'opacity-0 w-0 hidden' : 'opacity-100'}">Dashboard</span>
						</a>
					</li>
					<li>
						<a 
							href="/profile" 
							class="flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 min-h-[3rem]
							{page.url.pathname.startsWith('/profile') ? 'bg-primary text-primary-content shadow-md' : 'hover:bg-base-content/10'}
							{isSidebarCollapsed ? 'justify-center' : ''}"
							title="Profile Settings"
						>
							<User class="w-5 h-5 shrink-0" />
							<span class="whitespace-nowrap transition-opacity duration-200 {isSidebarCollapsed ? 'opacity-0 w-0 hidden' : 'opacity-100'}">Profile Settings</span>
						</a>
					</li>
					
					<!-- Management Section -->
					<li class="menu-title text-xs uppercase tracking-wider text-base-content/60 font-bold mt-8 mb-2 px-4 transition-opacity duration-200 {isSidebarCollapsed ? 'opacity-0 h-0 overflow-hidden hidden' : 'opacity-100'}">Management</li>
					
					<!-- All Resources -->
					<li>
						<a 
							href="/resources/list"
							class="flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 min-h-[3rem]
							{page.url.pathname === '/resources/list' ? 'bg-primary text-primary-content shadow-md' : 'hover:bg-base-content/10'}
							{isSidebarCollapsed ? 'justify-center' : ''}"
							title="All Resources"
						>
							<Folder class="w-5 h-5 shrink-0" />
							<span class="whitespace-nowrap transition-opacity duration-200 {isSidebarCollapsed ? 'opacity-0 w-0 hidden' : 'opacity-100'}">All Resources</span>
						</a>
					</li>
					
					<!-- General Settings -->
					<li>
						<a 
							href="/settings/general"
							class="flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 min-h-[3rem]
							{page.url.pathname === '/settings/general' ? 'bg-primary text-primary-content shadow-md' : 'hover:bg-base-content/10'}
							{isSidebarCollapsed ? 'justify-center' : ''}"
							title="General Settings"
						>
							<Settings class="w-5 h-5 shrink-0" />
							<span class="whitespace-nowrap transition-opacity duration-200 {isSidebarCollapsed ? 'opacity-0 w-0 hidden' : 'opacity-100'}">General Settings</span>
						</a>
					</li>
				</ul>
			</aside>
		</div>
	</div>
</div>

<style>
	:global(body) {
		transition: background-color 0.3s ease, color 0.3s ease;
	}
	
	@keyframes fadeIn {
		from { opacity: 0; transform: translateY(10px); }
		to { opacity: 1; transform: translateY(0); }
	}
	.animate-fade-in {
		animation: fadeIn 0.4s ease-out forwards;
	}
</style>
