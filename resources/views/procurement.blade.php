@extends('layouts.app')

@section('title', 'Procurement Monitoring Dashboard | PT Musashi Auto Parts Indonesia')

@section('content')
    <!-- ============================================================
         DASHBOARD PAGE HEADER
         ============================================================ -->
    <div class="dashboard-page">
        <div class="dashboard-header">
            <div class="dashboard-header-content">
                <div class="dashboard-header-left">
                    <h1 class="dashboard-page-title">Procurement Monitoring Dashboard</h1>
                    <p class="dashboard-page-description">
                        Comprehensive view of procurement activities, supplier performance, and cost analysis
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
                    Replace YOUR_PROCUREMENT_SECURE_EMBED_URL with your actual Power BI Secure Embed URL
                    Example: <iframe src="https://app.powerbi.com/reportEmbed?reportId=..." class="dashboard-iframe"></iframe>
                -->
                <iframe class="dashboard-iframe" title="ini fix bgt" width="1140" height="541.25"
                    src="https://app.powerbi.com/reportEmbed?reportId=463ba361-5a26-4fdb-9f7c-39bb556ae2a5&autoAuth=true&ctid=24959766-5c6f-4228-b658-2eaabf9d7581"
                    frameborder="0" allowFullScreen="true"></iframe>
            </div>
        </div>
    </div>
@endsection
