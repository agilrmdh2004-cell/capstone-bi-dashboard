@extends('layouts.app')

@section('title', 'Inventory Monitoring Dashboard | PT Musashi Auto Parts Indonesia')

@section('content')
<!-- ============================================================
         DASHBOARD PAGE HEADER
         ============================================================ -->
<div class="dashboard-page">
    <div class="dashboard-header">
        <div class="dashboard-header-content">
            <div class="dashboard-header-left">
                <h1 class="dashboard-page-title">Inventory Monitoring Dashboard</h1>
                <p class="dashboard-page-description">
                    Real-time monitoring of inventory levels, stock movements, and warehouse management metrics
                </p>
            </div>
            <div class="dashboard-header-right">
                <button class="back-btn" onclick="window.location.href='{{ url('/') }}'">
                    ← Back to Home
                </button>
            </div>
        </div>
    </div>

    <!-- ============================================================
         DASHBOARD EMBED CONTAINER
         ============================================================ -->
    <div class="dashboard-embed-container">
        <div class="dashboard-iframe-wrapper">
            <div class="dashboard-loading">
                <div class="dashboard-loading-spinner"></div>
                <div class="dashboard-loading-text">Loading Dashboard...</div>
            </div>
            <!-- 
                    POWER BI SECURE EMBED IFRAME
                    Replace YOUR_INVENTORY_SECURE_EMBED_URL with your actual Power BI Secure Embed URL
                    Example: <iframe src="https://app.powerbi.com/reportEmbed?reportId=..." class="dashboard-iframe"></iframe>
                -->
            <iframe class="dashboard-iframe" title="Inventory Monitoring" width="1140" height="541.25" src="https://app.powerbi.com/reportEmbed?reportId=51125932-08b4-4e85-9a85-5e4117837b45&autoAuth=true&ctid=24959766-5c6f-4228-b658-2eaabf9d7581" frameborder="0" allowFullScreen="true"></iframe>
        </div>
    </div>
</div>
@endsection