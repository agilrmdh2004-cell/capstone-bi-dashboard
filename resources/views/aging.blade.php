@extends('layouts.app')

@section('title', 'Aging Stock Dashboard | PT Musashi Auto Parts Indonesia')

@section('content')
<!-- ============================================================
         DASHBOARD PAGE HEADER
         ============================================================ -->
<div class="dashboard-page">
    <div class="dashboard-header">
        <div class="dashboard-header-content">
            <div class="dashboard-header-left">
                <h1 class="dashboard-page-title">Aging Stock Dashboard</h1>
                <p class="dashboard-page-description">
                    Analysis of aging inventory, slow-moving items, and stock obsolescence risks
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
                    Replace YOUR_AGING_SECURE_EMBED_URL with your actual Power BI Secure Embed URL
                    Example: <iframe src="https://app.powerbi.com/reportEmbed?reportId=..." class="dashboard-iframe"></iframe>
                -->
            <iframe class="dashboard-iframe" title="Aging Stock Dashboard 2" width="1140" height="541.25" src="https://app.powerbi.com/reportEmbed?reportId=355f6937-b52f-4cc2-8ac4-47e7fe6054a9&autoAuth=true&ctid=24959766-5c6f-4228-b658-2eaabf9d7581" frameborder="0" allowFullScreen="true"></iframe>
        </div>
    </div>
</div>
@endsection