@extends('layouts.app')

@section('title', 'Business Intelligence Dashboard | PT Musashi Auto Parts Indonesia')

@section('content')
<!-- ============================================================
         HERO SECTION
         ============================================================ -->
<section class="hero">
    <div class="hero-content">
        <div class="hero-logo">MA</div>
        <h1 class="hero-title">Business Intelligence Dashboard Portal</h1>
        <p class="hero-subtitle">PT Musashi Auto Parts Indonesia</p>
        <div class="hero-date" id="current-date"></div>
        <p class="hero-welcome">Welcome, {{ Auth::user()->name }}</p>
    </div>
</section>

<!-- ============================================================
         DASHBOARD SECTION
         ============================================================ -->
<section class="dashboard-section">
    <div class="container">
        <div class="section-header fade-in">
            <h2 class="section-title">Available Dashboards</h2>
            <p class="section-subtitle">Select a dashboard to view real-time business intelligence insights</p>
        </div>

        <div class="dashboard-grid">
            <!-- Inventory Dashboard Card -->
            <div class="dashboard-card fade-in" data-dashboard="inventory">
                <div class="dashboard-icon">📦</div>
                <h3 class="dashboard-card-title">Inventory Monitoring Dashboard</h3>
                <p class="dashboard-card-description">
                    Monitor inventory levels, stock movement, warehouse information, stock quantity and inventory value.
                </p>
                <button
                    class="dashboard-card-btn"
                    onclick="window.location='{{ route('inventory') }}'">
                    Open Dashboard
                </button>
            </div>

            <!-- Procurement Dashboard Card -->
            <div class="dashboard-card fade-in" data-dashboard="procurement">
                <div class="dashboard-icon">🛒</div>
                <h3 class="dashboard-card-title">Procurement Monitoring Dashboard</h3>
                <p class="dashboard-card-description">
                    Monitor purchase requests, purchase orders, approval status, procurement performance and supplier activities.
                </p>
                <button
                    class="dashboard-card-btn"
                    onclick="window.location='{{ route('procurement') }}'">
                    Open Dashboard
                </button>
            </div>

            <!-- Aging Stock Dashboard Card -->
            <div class="dashboard-card fade-in" data-dashboard="aging">
                <div class="dashboard-icon">📊</div>
                <h3 class="dashboard-card-title">Aging Stock Dashboard</h3>
                <p class="dashboard-card-description">
                    Monitor aging inventory, slow moving stock, dead stock, inventory risks and stock value.
                </p>
                <button
                    class="dashboard-card-btn"
                    onclick="window.location='{{ route('aging') }}'">
                    Open Dashboard
                </button>
            </div>
        </div>
    </div>
</section>
@endsection