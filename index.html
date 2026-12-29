<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<meta name="theme-color" content="#0F2A3F">
<title>Field Task Tracker</title>
<link rel="manifest" href="manifest.json">
<link rel="apple-touch-icon" href="icon-192.png">
<script>
function applyLook(){
  let look = {};
  try{ look = JSON.parse(localStorage.getItem('tt-look')) || {}; }catch(e){}
  const theme = look.theme || 'auto', root = document.documentElement;
  const shown = theme === 'auto' ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : theme;
  root.dataset.theme = shown; root.dataset.text = look.text || 'normal';
  const bar = document.querySelector('meta[name=theme-color]');
  if (bar) bar.content = shown === 'dark' ? '#0E161E' : '#0F2A3F';
  return look;
}
applyLook();
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyLook);
</script>
<style>
  :root{
    --navy:#0F2A3F;
    --navy-2:#173C57;
    --amber:#C97A1B;
    --amber-bg:#FBEBD6;
    --green:#1E7A4C;
    --green-bg:#E1F3E8;
    --grey:#6B7580;
    --grey-bg:#EEF0F2;
    --blue:#2361A6;
    --blue-bg:#E3EDF7;
    --workshop:#6B4FA0;
    --workshop-bg:#EDE7F6;
    --escalate:#B3261E;
    --escalate-bg:#FBE4E1;
    --paper:#F6F5F1;
    --ink:#152431;
    --line:#DADFE3;
    --radius:10px;
    --card:#fff; --card-2:#FAFAF8;
    font-size:16px;
  }
  *{box-sizing:border-box;}
  body{
    margin:0; background:var(--paper); color:var(--ink);
    font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;
    -webkit-font-smoothing:antialiased;
  }
  header.app{
    background:var(--navy); color:#fff; padding:16px 18px;
    display:flex; align-items:center; justify-content:space-between;
    position:sticky; top:0; z-index:10;
  }
  header.app .brand{display:flex; align-items:center; gap:10px;}
  header.app .brand .tag{
    width:10px;height:10px;border-radius:2px;background:var(--amber);
    transform:rotate(45deg);
  }
  header.app h1{font-size:17px; margin:0; font-weight:700; letter-spacing:.2px;}
  header.app .who{font-size:12px; opacity:.75;}
  header.app button.logout{
    background:transparent; color:#fff; border:1px solid rgba(255,255,255,.35);
    border-radius:8px; padding:6px 10px; font-size:12px; cursor:pointer;
  }

  #login-screen{
    max-width:380px; margin:12vh auto 0; background:var(--card); padding:32px 26px;
    border-radius:14px; box-shadow:0 1px 3px rgba(15,42,63,.08), 0 8px 24px rgba(15,42,63,.06);
  }
  #login-screen .tagmark{width:14px;height:14px;background:var(--amber);border-radius:3px;transform:rotate(45deg);margin:0 auto 18px;}
  #login-screen h1{text-align:center; font-size:19px; color:var(--navy); margin:0 0 4px;}
  #login-screen p.sub{text-align:center; color:var(--grey); font-size:13px; margin:0 0 24px;}
  label{display:block; font-size:12px; font-weight:600; color:var(--navy-2); margin:14px 0 6px; text-transform:uppercase; letter-spacing:.4px;}
  select, input[type=text], input[type=password], textarea{
    width:100%; padding:11px 12px; border:1px solid var(--line); border-radius:8px;
    font-size:15px; background:var(--card); color:var(--ink); font-family:inherit;
  }
  select:focus, input:focus, textarea:focus{outline:2px solid var(--blue); outline-offset:1px;}
  button.primary{
    width:100%; margin-top:20px; background:var(--navy); color:#fff; border:none;
    padding:13px; border-radius:8px; font-size:15px; font-weight:600; cursor:pointer;
  }
  button.primary:active{background:var(--navy-2);}
  button.ghost{
    width:100%; margin-top:10px; background:transparent; color:var(--navy-2);
    border:1.5px solid var(--line); padding:12px; border-radius:8px;
    font-size:14px; font-weight:600; cursor:pointer;
  }
  button.ghost:active{background:var(--grey-bg);}
  .auth-error{color:#B3261E; font-size:13px; margin-top:12px; text-align:center; display:none;}

  main{max-width:720px; margin:0 auto; padding:14px 14px 60px;}
  #dashboard-main{max-width:none; width:100%; padding:20px 28px 60px; box-sizing:border-box;}
  .dash-top-row{display:grid; grid-template-columns:repeat(auto-fit, minmax(320px,1fr)); gap:16px;}
  .dash-top-row .dash-card{margin-bottom:0;}
  .dash-grid{display:grid; grid-template-columns:repeat(auto-fit, minmax(380px,1fr)); gap:16px; align-items:start;}
  .dash-grid .dash-card{margin-bottom:0;}
  .role-banner{
    font-size:12.5px; color:var(--grey); padding:10px 4px 4px;
  }
  .filters{display:flex; gap:8px; overflow-x:auto; padding:8px 0 14px; -webkit-overflow-scrolling:touch;}
  .filters button{
    flex:0 0 auto; border:1px solid var(--line); background:var(--card); color:var(--navy-2);
    padding:7px 13px; border-radius:20px; font-size:13px; cursor:pointer;
  }
  .filters button.active{background:var(--navy); color:#fff; border-color:var(--navy);}

  .search-bar{position:relative; margin:14px 0 0;}
  .search-bar .search-icon{
    position:absolute; left:11px; top:50%; transform:translateY(-50%);
    width:16px; height:16px; color:var(--grey); pointer-events:none;
  }
  .search-bar input{
    width:100%; padding:10px 34px 10px 34px; border:1px solid var(--line); border-radius:10px;
    font-size:14.5px; background:var(--card); color:var(--ink); font-family:inherit;
  }
  .search-bar input:focus{outline:none; border-color:var(--navy-2);}
  .search-bar .search-clear{
    position:absolute; right:6px; top:50%; transform:translateY(-50%);
    border:none; background:transparent; color:var(--grey); font-size:15px;
    line-height:1; cursor:pointer; padding:6px 7px; border-radius:6px;
  }
  .search-bar .search-clear:active{background:var(--grey-bg);}
  .search-mode-banner{font-size:12.5px; color:var(--grey); padding:12px 2px 8px;}

  .tabs{display:flex; gap:6px; overflow-x:auto; padding:14px 0 0; -webkit-overflow-scrolling:touch; border-bottom:1px solid var(--line);}
  .tabs button{
    flex:0 0 auto; border:none; background:transparent; color:var(--grey);
    padding:10px 4px 12px; margin-right:16px; font-size:14.5px; font-weight:600; cursor:pointer;
    border-bottom:2.5px solid transparent; display:flex; align-items:center; gap:6px;
  }
  .tabs button .count{
    background:var(--grey-bg); color:var(--navy-2); font-size:11px; font-weight:700;
    border-radius:10px; padding:1px 7px;
  }
  .tabs button.active{color:var(--navy); border-bottom-color:var(--amber);}
  .tabs button.active .count{background:var(--navy); color:#fff;}

  .task-card{
    background:var(--card); border-radius:var(--radius); padding:14px 16px; margin-bottom:10px;
    border:1px solid var(--line); box-shadow:0 1px 2px rgba(15,42,63,.04);
    cursor:pointer;
  }
  .task-card .top{display:flex; justify-content:space-between; align-items:flex-start; gap:10px;}
  .task-card .merchant{font-weight:700; font-size:14.5px; color:var(--ink); line-height:1.3;}
  .task-card .meta{font-size:12.5px; color:var(--grey); margin-top:3px;}
  .status-chip{
    font-size:11px; font-weight:700; padding:4px 9px; border-radius:20px; white-space:nowrap;
    text-transform:uppercase; letter-spacing:.3px;
  }
  .status-Pending{background:var(--amber-bg); color:var(--amber);}
  .status-Completed{background:var(--green-bg); color:var(--green);}
  .status-Unassigned{background:var(--grey-bg); color:var(--grey);}
  .status-InProgress{background:var(--blue-bg); color:var(--blue);} /* legacy — old rows only, no longer assignable */
  .status-NeedWorkshopAttention{background:var(--workshop-bg); color:var(--workshop);}
  .status-NeedFurtherAttention{background:var(--escalate-bg); color:var(--escalate);}
  .task-card .bottom{display:flex; justify-content:space-between; margin-top:10px; font-size:12px; color:var(--grey);}
  .delay-flag{color:#B3261E; font-weight:700;}
  .task-card .ref-row{
    display:flex; align-items:center; gap:6px; margin-top:8px;
    font-size:12.5px; color:var(--navy-2);
  }
  .task-card .ref-row .ref-label{color:var(--grey); font-weight:600;}
  .task-card .ref-row .ref-value{font-weight:700; letter-spacing:.2px;}
  .task-card .copy-btn{
    display:inline-flex; align-items:center; justify-content:center;
    width:22px; height:22px; border-radius:6px; border:1px solid var(--line);
    background:var(--grey-bg); color:var(--grey); cursor:pointer; flex-shrink:0;
    padding:0;
  }
  .task-card .copy-btn:hover{background:var(--blue-bg); color:var(--blue); border-color:var(--blue);}
  .task-card .copy-btn.copied{background:var(--green-bg); color:var(--green); border-color:var(--green);}
  .task-card .copy-btn svg{width:12px; height:12px; pointer-events:none;}

  .empty{text-align:center; color:var(--grey); padding:60px 20px; font-size:14px;}

  /* Dashboard view */
  .dash-card{background:var(--card); border:1px solid var(--line); border-radius:14px; padding:18px 16px; margin-bottom:16px; box-shadow:0 1px 3px rgba(15,42,63,.05);}
  .dash-section-title{font-size:13px; font-weight:700; color:var(--navy-2); text-transform:uppercase; letter-spacing:.5px; margin:0 0 14px; display:flex; align-items:center; gap:8px;}
  .dash-section-title .swatch{width:8px; height:8px; border-radius:2px; background:var(--amber); transform:rotate(45deg); flex:0 0 auto;}
  .dash-hint{font-size:12px; color:var(--grey); margin:-8px 0 14px;}

  .stat-grid{display:grid; grid-template-columns:repeat(2,1fr); gap:10px;}
  .stat-tile{
    background:var(--card-2); border:1px solid var(--line); border-left:4px solid var(--navy);
    border-radius:8px; padding:12px 14px;
  }
  .stat-tile .label{font-size:10.5px; color:var(--grey); text-transform:uppercase; letter-spacing:.3px; margin-bottom:6px; font-weight:600;}
  .stat-tile .value{font-size:21px; font-weight:800; color:var(--navy); line-height:1.15;}
  .stat-tile.c-navy{border-left-color:var(--navy);}
  .stat-tile.c-green{border-left-color:var(--green);}
  .stat-tile.c-amber{border-left-color:var(--amber);}
  .stat-tile.c-blue{border-left-color:var(--blue);}
  .stat-tile.c-grey{border-left-color:var(--grey);}
  .stat-tile.c-red{border-left-color:#B3261E;}

  .dash-table-wrap{overflow-x:auto; border-radius:10px; border:1px solid var(--line); margin:0 -2px;}
  table.dash-table{width:100%; border-collapse:collapse; background:var(--card); font-size:13px; white-space:nowrap;}
  table.dash-table th{background:var(--grey-bg); color:var(--navy-2); text-align:left; padding:9px 12px; font-size:10.5px; font-weight:700; text-transform:uppercase; letter-spacing:.3px; position:sticky; top:0;}
  table.dash-table td{padding:9px 12px; border-top:1px solid var(--line); color:var(--ink);}
  table.dash-table tr:nth-child(even) td{background:var(--card-2);}
  .pct-badge{display:inline-block; padding:3px 10px; border-radius:20px; font-size:11.5px; font-weight:700; white-space:nowrap;}
  .pct-green{background:var(--green-bg); color:var(--green);}
  .pct-amber{background:var(--amber-bg); color:var(--amber);}
  .pct-red{background:#FBE4E1; color:#B3261E;}
  .pct-grey{background:var(--grey-bg); color:var(--grey);}
  .dash-subgroup{margin-bottom:18px;}
  .dash-subgroup:last-child{margin-bottom:0;}
  .dash-subtitle{
    font-size:12.5px; font-weight:700; color:var(--navy); margin:0 0 8px;
    padding-bottom:6px; border-bottom:1.5px solid var(--line); display:flex; align-items:center; justify-content:space-between;
  }
  .dash-subtitle .count{font-size:11px; font-weight:600; color:var(--grey); text-transform:none; letter-spacing:0;}

  .location-group{margin-bottom:16px;}
  .location-group:last-child{margin-bottom:0;}
  .location-title{
    font-size:12.5px; font-weight:700; color:var(--navy); margin:0 0 8px;
    padding-bottom:6px; border-bottom:1.5px solid var(--line); display:flex; align-items:center; justify-content:space-between;
  }
  .location-title .count{font-size:11px; font-weight:600; color:var(--grey); text-transform:none; letter-spacing:0;}

  /* Modal */
  #modal-bg{
    display:none; position:fixed; inset:0; background:rgba(15,36,54,.45); z-index:20;
    align-items:flex-end; justify-content:center;
  }
  #modal{
    background:var(--card); width:100%; max-width:480px; border-radius:16px 16px 0 0;
    padding:22px 20px 26px; max-height:88vh; overflow-y:auto;
  }
  @media (min-width:560px){
    #modal-bg{align-items:center;}
    #modal{border-radius:16px;}
  }
  #modal h2{font-size:17px; margin:0 0 2px; color:var(--navy);}
  #modal .addr{font-size:13px; color:var(--grey); margin-bottom:16px;}
  #modal .field-row{display:flex; gap:8px; font-size:12.5px; color:var(--navy-2); margin:6px 0;}
  .status-options{display:flex; gap:8px; margin-top:6px; flex-wrap:wrap;}
  .status-options button{
    flex:1; min-width:90px; padding:10px 6px; border-radius:8px; border:1.5px solid var(--line);
    background:var(--card); font-size:13px; font-weight:600; cursor:pointer; color:var(--grey);
  }
  .status-options button.selected{border-color:var(--navy); background:var(--navy); color:#fff;}
  #modal-actions{display:flex; gap:10px; margin-top:20px;}
  #modal-actions button{flex:1; padding:12px; border-radius:8px; font-size:14px; font-weight:600; cursor:pointer; border:none;}
  #cancel-btn{background:var(--grey-bg); color:var(--ink);}
  #save-btn{background:var(--navy); color:#fff;}
  #assign-select{margin-top:6px;}
  #modal-msg{font-size:12.5px; margin-top:10px; text-align:center;}

  /* new in this version */
  .nav{display:flex; gap:6px; flex-wrap:wrap; justify-content:flex-end;}
  header.app .nav button{background:transparent; color:#fff; border:1px solid rgba(255,255,255,.35); border-radius:8px; padding:6px 10px; font-size:12px; cursor:pointer;}
  header.app .nav button.active{background:var(--card); color:var(--navy);}
  .status-Closed{background:var(--green-bg); color:var(--green);}
  .more{margin:6px 0 0;}
  .notes-old{white-space:pre-wrap; font-size:12.5px; background:var(--grey-bg); border-radius:8px; padding:8px 10px; margin-top:8px; max-height:130px; overflow:auto;}
  .count-line{font-size:12.5px; color:var(--grey); padding:4px 2px 10px;}
  input[type=password].pin{letter-spacing:4px;}
  table.dash-table tr.click{cursor:pointer;}
  /* date filter */
  .date-bar{display:flex; align-items:center; gap:8px; padding:10px 0 0;}
  .date-bar label{display:inline; margin:0; font-size:11px; white-space:nowrap;}
  .date-bar input[type=date]{flex:1; width:auto; min-width:0; padding:9px 10px; font-size:14.5px; border-radius:10px;}
  .date-bar button{
    flex:0 0 auto; border:1px solid var(--line); background:var(--card); color:var(--navy-2);
    padding:9px 13px; border-radius:10px; font-size:13px; font-weight:600; cursor:pointer;
  }
  .date-bar button:active{background:var(--grey-bg);}
  [hidden]{display:none !important;}
  #view-dash{max-width:1100px;}
  /* locations */
  .loc-row{display:flex; align-items:center; gap:12px; background:var(--card); border:1px solid var(--line); border-radius:var(--radius); padding:12px 14px; margin:0 0 8px; text-transform:none; letter-spacing:0; font-weight:400; cursor:pointer;}
  .loc-row input{width:20px; height:20px; flex:0 0 auto;}
  .loc-row .name{font-size:14.5px; font-weight:700; color:var(--ink);}
  .loc-row .sub{font-size:12.5px; color:var(--grey); margin-top:2px;}
  .loc-row .warn{color:var(--escalate); font-weight:600;}
  #loc-bar{position:sticky; bottom:0; background:var(--card); border:1px solid var(--line); border-radius:12px; padding:12px; box-shadow:0 -4px 14px rgba(15,42,63,.08);}
  #loc-bar label{display:flex; align-items:center; gap:8px; margin:8px 0 0; text-transform:none;}
  #loc-bar button.primary{margin-top:10px;}
  #bk-body td button{border:1px solid var(--line); background:var(--card); color:var(--navy-2); border-radius:8px; padding:7px 11px; font-size:12.5px; font-weight:600; cursor:pointer; margin-left:6px;}
  #bk-body td button.danger{color:var(--escalate);}
  #bk-body button:disabled{opacity:.4;}
  #bk-body table.dash-table td, #bk-body table.dash-table th{padding:8px; white-space:normal;}
  #bk-body td button{margin:2px 0 2px 6px;}
  #loc-msg{font-size:12.5px; color:var(--navy-2); padding:8px 2px;}
  /* activity log */
  #view-log .date-bar{padding:0 0 10px;}
  #view-log select{margin-bottom:10px;}
  .log-row{background:var(--card); border:1px solid var(--line); border-radius:var(--radius); padding:10px 14px; margin-bottom:8px; font-size:13px; overflow-wrap:anywhere;}
  .log-row .when{font-size:11.5px; color:var(--grey); margin-bottom:3px;}
  .log-row .job{font-size:12px; color:var(--navy-2); margin-top:3px;}
  .log-row .note{white-space:pre-wrap;}

  /* ---------- look and motion ---------- */
  header.app{background:linear-gradient(135deg,#0F2A3F,#1D4A6B); padding-top:calc(14px + env(safe-area-inset-top)); gap:10px; flex-wrap:wrap;}
  header.app .brand{margin-right:auto;}
  header.app .tools{display:flex; gap:6px; order:3;}
  header.app .tools button{background:rgba(255,255,255,.1); color:#fff; border:none; border-radius:20px; padding:8px 13px; font-size:12px; font-weight:600; cursor:pointer;}
  header.app .nav{order:2;}
  .nav svg{width:21px; height:21px; fill:none; stroke:currentColor; stroke-width:1.8; stroke-linecap:round; stroke-linejoin:round;}
  header.app .nav button{display:flex; align-items:center; gap:6px; border:none; border-radius:20px; transition:background .2s, color .2s;}
  .nav svg{width:16px; height:16px;}
  body:has(#login-screen:not([hidden])){background:linear-gradient(160deg,#0F2A3F 0 42%,var(--paper) 42%); min-height:100vh;}
  #login-screen{animation:rise .45s cubic-bezier(.2,.8,.2,1) both; margin-left:max(16px, calc(50% - 190px)); margin-right:max(16px, calc(50% - 190px));}
  #login-screen .tagmark{animation:turn .7s cubic-bezier(.2,1.4,.4,1) both;}
  button.link{display:block; margin:14px auto 0; background:none; border:none; color:var(--blue); font-size:14px; font-weight:600; cursor:pointer;}
  #bio-btn{padding:16px;}
  #bio-btn.second{background:var(--card); color:var(--navy); border:1.5px solid var(--line);}
  button{-webkit-tap-highlight-color:transparent;}
  button:not(:disabled):active{transform:scale(.97);}
  button{transition:transform .12s, background-color .2s, color .2s, border-color .2s;}
  .search-bar input{border-radius:24px; padding:12px 18px !important;}
  .task-card{border-left:5px solid var(--grey); border-radius:14px; transition:transform .12s, box-shadow .2s;}
  .task-card:active{transform:scale(.98);}
  @media (hover:hover){ .task-card:hover{box-shadow:0 6px 18px rgba(15,42,63,.1); transform:translateY(-1px);} }
  .task-card[data-s=Pending]{border-left-color:var(--amber);}
  .task-card[data-s=Completed], .task-card[data-s=Closed]{border-left-color:var(--green);}
  .task-card[data-s=NeedWorkshopAttention]{border-left-color:var(--workshop);}
  .task-card[data-s=NeedFurtherAttention]{border-left-color:var(--escalate);}
  .enter{animation:rise .35s cubic-bezier(.2,.8,.2,1) both; animation-delay:calc(var(--n) * 45ms);}
  main:not([hidden]){animation:fade .25s both;}
  .done-btn{width:100%; margin-top:12px; padding:11px; border-radius:10px; border:1.5px solid var(--green); background:var(--card); color:var(--green); font-size:14px; font-weight:700; cursor:pointer;}
  .done-btn.sure{background:var(--green); color:#fff; animation:pop .3s both;}
  .skel{height:104px; border-radius:14px; margin-bottom:10px; background:linear-gradient(90deg,var(--card) 25%,var(--grey-bg) 45%,var(--card) 65%) 0 0/300% 100%; animation:shine 1.2s linear infinite;}
  .map-link{display:block; text-align:center; margin:0 0 12px; padding:11px; border-radius:10px; background:var(--blue-bg); color:var(--blue); font-weight:700; font-size:14px; text-decoration:none;}
  .map-row{display:flex; gap:8px; margin:0 0 8px;} .map-row > *{flex:1; margin:0; font-size:13px;}
  #modal-bg{animation:fade .2s both;}
  #modal{animation:sheet .32s cubic-bezier(.2,.8,.2,1) both;}
  #toast{position:fixed; left:50%; bottom:calc(86px + env(safe-area-inset-bottom)); transform:translate(-50%,20px); opacity:0; pointer-events:none; z-index:30;
    background:var(--navy); color:#fff; padding:12px 20px; border-radius:30px; font-size:14px; font-weight:600; max-width:90vw; box-shadow:0 8px 24px rgba(15,42,63,.3); transition:opacity .25s, transform .25s;}
  #toast.show{opacity:1; transform:translate(-50%,0);}
  @keyframes rise{from{opacity:0; transform:translateY(16px);}}
  @keyframes fade{from{opacity:0;}}
  @keyframes sheet{from{transform:translateY(60px); opacity:0;}}
  @keyframes pop{50%{transform:scale(1.04);}}
  @keyframes turn{from{transform:rotate(-135deg) scale(.2);}}
  @keyframes shine{to{background-position:-300% 0;}}
  /* phones: menu at the bottom, within thumb reach */
  @media (max-width:760px){
    header.app .nav{position:fixed; left:0; right:0; bottom:0; z-index:15; flex-wrap:nowrap; justify-content:space-around; gap:0;
      background:var(--card); border-top:1px solid var(--line); padding:6px 2px calc(6px + env(safe-area-inset-bottom)); box-shadow:0 -4px 16px rgba(15,42,63,.08);}
    header.app .nav button{flex:1; min-width:0; flex-direction:column; gap:3px; padding:6px 0; font-size:10px; font-weight:600; color:var(--grey); border-radius:12px;}
    header.app .nav button.active{background:var(--amber-bg); color:var(--navy);}
    .nav svg{width:21px; height:21px;}
    main, #dashboard-main{padding-bottom:calc(92px + env(safe-area-inset-bottom));}
    #loc-bar{bottom:calc(68px + env(safe-area-inset-bottom));}
    #app.solo .nav{display:none;}
    #app.solo main{padding-bottom:40px;}
    #app.solo ~ #toast{bottom:24px;}
  }
  #modal{overscroll-behavior:contain; max-height:88dvh;}
  #m-log{height:170px; overflow-y:auto; overscroll-behavior:contain;}   /* fixed, so the window does not jump when history arrives */
  /* locations by tech lead */
  .lead-card{background:var(--card); border:1px solid var(--line); border-radius:14px; padding:14px; margin-bottom:12px;}
  .lead-card h3{margin:0 0 10px; font-size:15px; color:var(--navy); display:flex; justify-content:space-between; gap:8px;}
  .lead-card h3 small{color:var(--grey); font-weight:600;}
  .chips{display:flex; flex-wrap:wrap; gap:8px; margin-bottom:12px;}
  .chip{display:inline-flex; align-items:center; gap:4px; background:var(--grey-bg); border-radius:20px; padding:3px 4px 3px 13px; font-size:13.5px; font-weight:600;}
  .chip button{border:none; background:var(--card); color:var(--escalate); width:28px; height:28px; border-radius:50%; font-size:17px; line-height:1; cursor:pointer;}
  .add-row{display:flex; gap:8px;}
  .add-row input{flex:1; min-width:0;}
  .add-row button{border:none; background:var(--navy); color:#fff; border-radius:8px; padding:0 18px; font-weight:700; cursor:pointer;}
  .move-line{display:flex; align-items:center; gap:8px; text-transform:none; margin:0 0 12px; font-size:13px;}
  .hint{font-size:12.5px; font-weight:600; margin-top:6px;}
  .hint .have{color:var(--green);}
  .hint .other{color:var(--amber);}
  .chip.same{background:var(--green-bg); box-shadow:0 0 0 2px var(--green); animation:pop .3s;}
  .swap-open{margin:0 0 12px; background:var(--card);}
  .sw-find{margin-top:8px;}
  .picks{max-height:170px; overflow-y:auto; overscroll-behavior:contain; border:1px solid var(--line); border-radius:8px; margin-top:8px; padding:2px 10px;}
  label.pick{display:flex; align-items:center; gap:10px; margin:0; padding:9px 0; text-transform:none; letter-spacing:0; font-size:14px; font-weight:600; border-top:1px solid var(--line); cursor:pointer;}
  label.pick:first-child{border-top:none;}
  label.pick input{width:19px; height:19px; flex:0 0 auto;}
  label.pick small{margin-left:auto; color:var(--grey); font-weight:400;}
  label.pick.all{color:var(--blue);}
  .quick{display:flex; flex-wrap:wrap; gap:6px; margin-bottom:8px;}
  .quick button{border:1px solid var(--line); background:var(--grey-bg); color:var(--navy-2); border-radius:16px; padding:7px 11px; font-size:12.5px; cursor:pointer;}
  .past{margin:10px 0; padding:9px 11px; border-radius:8px; background:var(--amber-bg); font-size:12.5px;}
  #toast{width:max-content;}
  #toast button{margin-left:14px; border:none; background:var(--card); color:var(--navy); border-radius:16px; padding:6px 14px; font-weight:700; cursor:pointer;}
  button.ghost:disabled{opacity:.45; cursor:default;}
  .meter{height:14px; border-radius:8px; background:var(--grey-bg); overflow:hidden; margin:8px 0;}
  .meter div{height:100%; border-radius:8px; background:var(--green); transition:width .8s;}
  .meter.warn div{background:var(--amber);} .meter.bad div{background:var(--escalate);}
  .tags{display:flex; flex-wrap:wrap; gap:6px; margin-top:8px;}
  .tags span{font-size:11px; font-weight:700; padding:3px 8px; border-radius:12px; text-transform:uppercase;}
  .tag-Urgent{background:var(--escalate-bg); color:var(--escalate);} .tag-High{background:var(--amber-bg); color:var(--ink); box-shadow:inset 0 0 0 1px var(--amber);} .tag-due{background:var(--blue-bg); color:var(--blue);}
  .due-row{display:flex; gap:8px;} .due-row > *{flex:1; min-width:0;}
  input[type=date], input[type=number]{width:100%; padding:10px; border:1px solid var(--line); border-radius:8px; background:var(--card); color:var(--ink); font-family:inherit; font-size:15px;}
  .rule{display:grid; grid-template-columns:1fr 1fr 70px 100px 36px; gap:6px; margin-bottom:8px;}
  @media (max-width:560px){ .rule{grid-template-columns:minmax(0,1.6fr) 58px minmax(0,1fr) 32px; padding-bottom:8px; border-bottom:1px solid var(--line);} .rule .r-bank{grid-column:1 / -1;} }
  .rule input[type=number]{padding-left:6px; padding-right:4px;}
  .r-del, .lv-del{border:1px solid var(--line); background:var(--card); color:var(--escalate); border-radius:8px; cursor:pointer;}
  .lv-del{float:right; padding:4px 10px;}
  #sg-canvas{width:100%; margin-top:8px; background:#fff; border:2px dashed var(--line); border-radius:10px; touch-action:none;}
  .sig{display:block; max-width:100%; height:70px; margin-top:6px; background:#fff; border-radius:8px;}
  header.app button{white-space:nowrap;}
  @media (max-width:390px){ header.app button{padding-left:9px; padding-right:9px; font-size:12px;} }
  .urgent-btn{display:block; width:100%; margin-top:8px; padding:8px; border-radius:10px; border:1px solid var(--line); background:var(--card); color:var(--escalate); font-weight:700; font-family:inherit; cursor:pointer;}
  .urgent-btn.on{color:var(--muted, var(--ink)); font-weight:600;}
  .task-card.urgent{box-shadow:0 0 0 2px var(--escalate);}
  .bk-open{display:flex; gap:10px; align-items:center; margin:0 0 12px; font-weight:700; cursor:pointer;}
  .bk-open input{width:20px; height:20px;}
  .bk-cat{display:flex; gap:10px; align-items:center; margin:0 0 12px; font-weight:700;}
  .bk-cat select{flex:1; max-width:320px; padding:10px; border:1px solid var(--line); border-radius:8px; background:var(--card); color:var(--ink); font-family:inherit; font-size:15px;}
  .remove-btn{display:block; width:100%; margin-top:10px; padding:10px; border-radius:10px; border:1px solid var(--escalate); background:var(--card); color:var(--escalate); font-weight:700; font-family:inherit; cursor:pointer;}
  .location-title.hot{color:var(--escalate);}
  .net-bar{padding:8px 14px; font-size:12.5px; font-weight:600; text-align:center; background:var(--grey-bg); color:var(--navy-2);}
  .net-bar.warn{background:var(--amber-bg); color:#7A4A0E;}
  .net-bar.bad{background:var(--escalate-bg); color:var(--escalate);}
  .net-bar button{margin-left:8px; border:1px solid currentColor; background:var(--card); color:inherit; border-radius:14px; padding:3px 10px; font-weight:700; cursor:pointer;}
  /* ---------- live animations ---------- */
  .status-chip{display:inline-flex; align-items:center; gap:5px;}
  .status-NeedFurtherAttention::before, .status-NeedWorkshopAttention::before, .status-Pending::before{content:''; width:6px; height:6px; border-radius:50%; background:currentColor; animation:blink 1.6s ease-in-out infinite;}
  .delay-flag{animation:blink 1.6s ease-in-out infinite;}
  #sync-bar:not(.bad)::before{content:''; display:inline-block; width:8px; height:8px; margin-right:7px; border-radius:50%; background:var(--green); animation:live 2s infinite;}
  .net-bar{animation:drop .3s both;}
  header.app .brand .tag{animation:sway 4s ease-in-out infinite;}
  header.app{background-size:200% 100%; background-image:linear-gradient(110deg,#0F2A3F,#1D4A6B,#0F2A3F); animation:flow 12s ease-in-out infinite;}
  .nav button.active svg{animation:hop .45s both;}
  .tabs button.active .count{animation:pop .35s both;}
  button{position:relative;}
  .ripple{position:absolute; border-radius:50%; background:currentColor; opacity:.2; pointer-events:none; animation:ripple .5s ease-out forwards;}
  .ghost-card{position:fixed; z-index:25; pointer-events:none; margin:0; animation:away .55s cubic-bezier(.5,0,.8,.4) forwards;}
  .party{position:fixed; inset:0; z-index:28; pointer-events:none; overflow:hidden;}
  .party svg{position:absolute; left:50%; top:42%; width:110px; height:110px; margin:-55px 0 0 -55px; animation:badge 1.3s both;}
  .party circle{fill:var(--green);}
  .party path{fill:none; stroke:#fff; stroke-width:7; stroke-linecap:round; stroke-linejoin:round; stroke-dasharray:70; stroke-dashoffset:70; animation:draw .45s .2s ease-out forwards;}
  .party i{position:absolute; left:50%; top:42%; width:8px; height:13px; border-radius:2px; animation:burst 1.1s cubic-bezier(.2,.7,.4,1) forwards;}
  #list .empty::before{content:'✓'; display:block; width:56px; height:56px; line-height:56px; margin:0 auto 14px; border-radius:50%; background:var(--green-bg); color:var(--green); font-size:28px; animation:float 3s ease-in-out infinite;}
  .dash-card.enter{animation-delay:calc(var(--n) * 80ms);}
  table.dash-table td.bar{background:linear-gradient(var(--green),var(--green)) 0 100%/var(--p) 3px no-repeat;}
  table.dash-table td.bar.grow{animation:grow .9s ease-out both;}
  @keyframes blink{50%{opacity:.35;}}
  @keyframes live{0%{box-shadow:0 0 0 0 rgba(30,122,76,.55);} 70%,100%{box-shadow:0 0 0 7px rgba(30,122,76,0);}}
  @keyframes drop{from{opacity:0; transform:translateY(-100%);}}
  @keyframes sway{50%{transform:rotate(225deg);}}
  @keyframes flow{50%{background-position:100% 0;}}
  @keyframes hop{40%{transform:translateY(-5px) scale(1.15);}}
  @keyframes ripple{to{transform:scale(2.6); opacity:0;}}
  @keyframes away{to{transform:translateX(110%) rotate(5deg); opacity:0;}}
  @keyframes badge{0%{transform:scale(0);} 25%{transform:scale(1.15);} 35%,75%{transform:scale(1); opacity:1;} 100%{transform:scale(.8); opacity:0;}}
  @keyframes draw{to{stroke-dashoffset:0;}}
  @keyframes burst{to{transform:translate(var(--x),var(--y)) rotate(var(--r)); opacity:0;}}
  @keyframes float{50%{transform:translateY(-7px);}}
  @keyframes grow{from{background-size:0 3px;}}
  /* ---------- dark, sunlight and large text ---------- */
  :root[data-theme=dark]{
    color-scheme:dark;
    --card:#1A2733; --card-2:#202F3D; --paper:#0E161E; --ink:#F5F8FB; --line:#3D5264;
    --navy:#BFE0FA; --navy-2:#DCEBF8; --grey:#C2CFDA; --grey-bg:#293A49;
    --amber:#F0A848; --amber-bg:#3D2C12; --green:#5FCB92; --green-bg:#14362A; --blue:#7DB5F0; --blue-bg:#17304A;
    --workshop:#BBA2F0; --workshop-bg:#2C2345; --escalate:#FF8A80; --escalate-bg:#44201E;
  }
  :root[data-theme=dark] :is(button.primary, .filters button.active, .tabs button.active .count, .status-options button.selected, #save-btn, #toast, .add-row button){color:#0E161E;}
  :root[data-theme=dark] :is(.delay-flag, .auth-error, .pct-red){color:var(--escalate);}
  :root[data-theme=dark] .pct-red{background:var(--escalate-bg);}
  :root[data-theme=dark] .net-bar.warn{color:var(--amber);}
  :root[data-theme=dark] body:has(#login-screen:not([hidden])){background:linear-gradient(160deg,#1D4A6B 0 42%,var(--paper) 42%);}
  :root[data-theme=sun]{--paper:#fff; --ink:#000; --line:#5C6670; --grey:#2F363D; --navy:#001B33; --navy-2:#002745; --amber:#8A4B00; --green:#0B5C34; --blue:#0A4A8F; --card-2:#fff;}
  :root[data-theme=sun] :is(.task-card, .dash-card, .filters button, select, input, textarea){border-width:2px;}
  :root[data-theme=sun] .task-card{border-left-width:7px;}
  :root[data-theme=sun] :is(.meta, .bottom, .ref-row, .status-chip, .count-line, .sub){font-weight:700;}
  :root[data-text=large] :is(main, #login-screen, .net-bar){zoom:1.18;}
  :root[data-text=large] #modal{zoom:1.15; max-height:76dvh;}
  :root[data-theme=dark] :is(input, textarea)::placeholder{color:#A9B8C6; opacity:1;}
  :root[data-theme=dark] :is(.meta, .bottom, .ref-row, .count-line, .sub, .when, .dash-hint, .addr){font-size:13px;}
  :root[data-theme=dark] :is(.stat-tile .label, table.dash-table th, header.app .nav button){font-size:11.5px;}
  :root[data-theme=dark] header.app .who{opacity:.95;}

  /* ---------- scrollbars ---------- */
  ::-webkit-scrollbar{width:8px; height:8px;}
  ::-webkit-scrollbar-track{background:transparent;}
  ::-webkit-scrollbar-thumb{background:rgba(120,140,160,.4); border-radius:8px;}
  ::-webkit-scrollbar-thumb:hover{background:rgba(120,140,160,.7);}
  ::-webkit-scrollbar-button{display:none;}
  @supports not selector(::-webkit-scrollbar){ *{scrollbar-width:thin; scrollbar-color:rgba(120,140,160,.45) transparent;} }
  /* rows of tabs and filters: swipe on a phone with no bar; wrap onto new lines with a mouse */
  .tabs, .filters{scrollbar-width:none;}
  .tabs::-webkit-scrollbar, .filters::-webkit-scrollbar{display:none;}
  @media (hover:hover) and (pointer:fine){ .tabs, .filters{flex-wrap:wrap; overflow:visible;} }

  /* ---------- date picker ---------- */
  .date-btn{flex:1; min-width:0; display:flex; align-items:center; gap:8px; padding:11px 14px; border:1px solid var(--line); border-radius:12px; background:var(--card); color:var(--ink); font-size:14.5px; font-weight:600; cursor:pointer; white-space:nowrap;}
  .date-btn.none{color:var(--grey); font-weight:400;}
  .date-btn svg{width:17px; height:17px; flex:0 0 auto; fill:none; stroke:var(--amber); stroke-width:2; stroke-linecap:round;}
  .date-bar .date-btn{flex:1; padding:11px 12px; border-radius:12px;}
  .cal-head{display:flex; align-items:center; justify-content:space-between; margin-bottom:10px;}
  .cal-head b{font-size:16px; color:var(--navy);}
  .cal-head button{width:40px; height:40px; border-radius:50%; border:1px solid var(--line); background:var(--card); color:var(--ink); font-size:20px; cursor:pointer;}
  .cal{display:grid; grid-template-columns:repeat(7,1fr); gap:4px; text-align:center;}
  .cal span{font-size:11px; font-weight:700; color:var(--grey); padding:4px 0;}
  .cal button{aspect-ratio:1; border:none; border-radius:50%; background:transparent; color:var(--ink); font-size:14.5px; cursor:pointer; padding:0;}
  .cal button:hover{background:var(--grey-bg);}
  .cal button.today{box-shadow:inset 0 0 0 2px var(--amber);}
  .cal button.on{background:var(--amber); color:#fff; font-weight:700;}
  .cal-quick{display:flex; gap:8px; margin-top:14px;}
  .cal-quick button{flex:1; padding:11px; border-radius:10px; border:1px solid var(--line); background:var(--card); color:var(--ink); font-weight:600; cursor:pointer;}
  @media (prefers-reduced-motion:reduce){ *{animation:none !important; transition:none !important;} }
</style>
</head>
<body>

<div id="login-screen" class="box">
  <div class="tagmark"></div>
  <h1>Field Task Tracker</h1>
  <p class="sub">POS &amp; Non-POS breakdown &amp; installation updates</p>
  <label for="login-name">Your name</label>
  <select id="login-name"></select>
  <button class="primary" id="bio-btn" hidden>Log in with fingerprint / face</button>
  <div id="pin-box">
    <label for="login-pin">PIN</label>
    <input type="password" id="login-pin" class="pin" inputmode="numeric" maxlength="8" autocomplete="current-password">
    <button class="primary" id="login-btn">Log in</button>
  </div>
  <button type="button" class="link" id="use-pin" hidden>Use PIN instead</button>
  <button type="button" class="link" id="login-look">Display settings</button>
  <div id="login-error" class="auth-error"></div>
</div>

<div id="app" hidden>
  <header class="app">
    <div class="brand"><div class="tag"></div><div><h1>Task Tracker</h1><div class="who" id="who"></div></div></div>
    <div class="nav">
      <button data-view="jobs"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/></svg><span>Jobs</span></button>
      <button data-view="dash"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 20V11M12 20V4M19 20v-6"/></svg><span>Dashboard</span></button>
      <button data-view="people"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-4 3-6 6.5-6s6.5 2 6.5 6M16 5a3.5 3.5 0 0 1 0 6.5M18 14c2.3.7 3.5 2.6 3.5 6"/></svg><span>People</span></button>
      <button data-view="locs"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/></svg><span>Locations</span></button>
      <button data-view="backup"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16v13H4zM3 4h18v3H3zM10 11h4"/></svg><span>Backup</span></button>
      <button data-view="log"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg><span>Log</span></button>
    </div>
    <div class="tools">
      <button id="install-btn" hidden>Install</button>
      <button id="alert-btn" hidden>Alerts</button>
      <button id="leave-btn" hidden>Leave</button>
      <button id="look-btn">Display</button>
      <button id="pin-btn">PIN</button>
      <button id="logout-btn">Log out</button>
    </div>
  </header>
  <div class="net-bar" id="net-bar" hidden></div>
  <div class="net-bar" id="sync-bar" hidden></div>
  <div class="net-bar" id="store-bar" hidden></div>

  <main id="view-jobs">
    <div class="search-bar"><input type="text" id="search" placeholder="Search merchant, TID, location, technician…" autocomplete="off" style="padding-left:12px"></div>
    <div class="date-bar" id="date-bar" hidden>
      <label for="date-pick">Search by date</label>
      <input type="date" id="date-pick">
      <button type="button" id="date-clear" hidden>Clear</button>
    </div>
    <div class="tabs" id="tabs"></div>
    <div class="filters" id="filters"></div>
    <div class="count-line" id="count-line"></div>
    <div id="list"></div>
    <button class="ghost more" id="more" hidden>Load more</button>
  </main>

  <main id="view-dash" hidden></main>

  <main id="view-people" hidden>
    <button class="primary" id="add-person" style="margin:0 0 14px">Add person</button>
    <button class="ghost" id="rules-btn" style="margin:0 0 14px">Due date rules</button>
    <div id="people"></div>
  </main>

  <main id="view-locs" hidden>
    <div class="filters" id="loc-mode"></div>
    <input type="text" id="loc-search" placeholder="Search location or tech lead…" autocomplete="off">
    <div class="filters" id="loc-filters"></div>
    <div class="count-line" id="loc-count"></div>
    <button class="primary" id="loc-city" style="margin:0 0 12px" hidden></button>
    <div id="loc-list"></div>
    <button class="ghost" id="loc-add" style="margin:0 0 12px">Add a location that is not listed</button>
    <div id="loc-msg"></div>
    <div id="loc-bar" hidden>
      <select id="loc-lead"></select>
      <label><input type="checkbox" id="loc-move" checked> Also move open jobs to this lead</label>
      <button class="primary" id="loc-save">Assign</button>
      <button type="button" class="remove-btn" id="loc-del">Remove</button>
    </div>
  </main>

  <main id="view-backup" hidden>
    <div id="bk-store"></div>
    <div id="bk-msg" class="count-line"></div>
    <div id="bk-body"></div>
  </main>

  <main id="view-log" hidden>
    <div class="date-bar">
      <label for="log-from">From</label><input type="date" id="log-from">
      <label for="log-to">To</label><input type="date" id="log-to">
    </div>
    <select id="log-who"><option value="">Everyone</option></select>
    <input type="text" id="log-search" placeholder="Search job code, merchant, note…" autocomplete="off">
    <div class="filters" id="log-types"></div>
    <div id="log-summary"></div>
    <div class="count-line" id="log-count"></div>
    <div id="log-list"></div>
    <button class="ghost more" id="log-more" hidden>Load more</button>
  </main>
</div>

<div id="modal-bg"><div id="modal"></div></div>
<div id="toast" role="status"></div>

<script src="https://cdn.jsdelivr.net/npm/@simplewebauthn/browser@13.3.0/dist/bundle/index.umd.min.js"></script>
<script>
/* ========= PASTE YOUR TWO SUPABASE VALUES HERE =========
   Supabase > Project Settings > Data API (URL) and API Keys (publishable key).
   Never put the "secret" key in this file. */
const SUPABASE_URL = 'https://kwfsqathjxqbrdwlrwmg.supabase.co';
const SUPABASE_KEY = 'sb_publishable_C3dhOq_Bc3Yz6JSgHov_Gg_CaCyDDiD';

const VAPID_PUBLIC = 'BCli-uaAVHJLhbMHDRLY54HbAAUEz-RATCISqxrCvfGi0AlbgxUTj2Z3a6Q3YaGKfzuhHue0k2isXUI05q85z88';   // public half of the notification key

const TABS = [['New Installation','POS Courier'],['Field Visit','POS Field Visit'],['Field Transfer','POS Field Transfer'],['Breakdown','Breakdown'],['Service Agreement','Service Agreements']];
const SET_STATUSES = ['Pending','Need Workshop Attention','Need Further Attention','Completed','Closed'];
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const store = {
  get(){ try{ return JSON.parse(localStorage.getItem('tt-session')); }catch(e){ return null; } },
  set(v){ try{ v ? localStorage.setItem('tt-session', JSON.stringify(v)) : localStorage.removeItem('tt-session'); }catch(e){} }
};
const DATE_FILTER_ROLES = ['tech', 'lead', 'admin'];   // roles that get the date picker
let me = null, names = [], view = 'jobs', tab = TABS[0][0], filter = 'Open', query = '', tasks = [], total = 0, seq = 0;
let dateSel = '';                               // YYYY-MM-DD, empty = all dates
const canFilterDates = () => !!me && DATE_FILTER_ROLES.includes(me.role);

const offlineError = () => Object.assign(new Error('No connection'), { offline:true });
async function rpc(fn, args = {}){
  const slow = ['app_tasks','app_update','app_names'].includes(fn) && AbortSignal.timeout;   // weak signal: give up and keep it
  let res, data;
  try{
    res = await fetch(SUPABASE_URL + '/rest/v1/rpc/' + fn, {
      method:'POST', headers:{ apikey: SUPABASE_KEY, 'Content-Type':'application/json' }, body: JSON.stringify(args),
      signal: slow ? AbortSignal.timeout(25000) : undefined
    });
    const text = await res.text();
    data = text ? JSON.parse(text) : null;
  }catch(e){ throw offlineError(); }
  if ([502,503,504].includes(res.status)) throw offlineError();
  if (!res.ok){
    if (String(data && data.message).includes('SESSION_EXPIRED')){ signOut(); throw new Error('Please log in again'); }
    throw new Error((data && data.message) || 'Server error');
  }
  return data;
}
const call = (fn, args = {}) => rpc(fn, Object.assign({ p_token: me.token }, args));
let toastWait;
function toast(text){
  $('toast').textContent = text; $('toast').style.pointerEvents = 'none'; $('toast').classList.add('show');
  clearTimeout(toastWait); toastWait = setTimeout(() => $('toast').classList.remove('show'), 2600);
}

/* ---------- login ---------- */
let serverDown = false;
/* "open" lasts until the app or tab is closed, so a reload does not ask again */
const visit = v => { try{ if (v === undefined) return sessionStorage.getItem('tt-open') === '1'; v ? sessionStorage.setItem('tt-open', '1') : sessionStorage.removeItem('tt-open'); }catch(e){} return false; };
/* a different person is logging in on this phone: end the previous login and its notifications */
async function replaceUser(next){
  const old = store.get();
  if (!old) return;
  rpc('app_logout', { p_token: old.token }).catch(() => {});
  if (old.name !== next) await stopAlerts();
}
async function loadNames(){
  try{
    try{ names = await rpc('app_names'); remember('tt-names', names); }
    catch(e){ serverDown = !!e.offline; names = recall('tt-names') || []; if (!names.length) throw e; }
    const groups = [['lead','Tech Leads'],['tech','Technicians'],['admin','Office']];
    $('login-name').innerHTML = groups.map(([r,l]) => `<optgroup label="${l}">` +
      names.filter(n => n.role === r).map(n => `<option>${esc(n.name)}</option>`).join('') + '</optgroup>').join('');
  }catch(e){ showError('Could not reach the server. Check your connection and reload.'); }
}
function showError(t){ $('login-error').textContent = t; $('login-error').style.display = t ? 'block' : 'none'; }
async function login(){
  showError('');
  try{
    const r = await rpc('app_login', { p_name: $('login-name').value, p_pin: $('login-pin').value });
    if (r.error) return showError(r.error);
    await replaceUser(r.name); me = r; store.set(me); $('login-pin').value = ''; remember('tt-last', r.name); start(); offerBio();
  }catch(e){ showError(e.message); }
}
function signOut(){
  visit(false); stopAlerts(); try{ localStorage.removeItem('tt-cache'); }catch(e){}
  $('net-bar').hidden = $('sync-bar').hidden = $('store-bar').hidden = true;
  $('bk-store').innerHTML = ''; storeAt = 0;
  me = null; store.set(null); closeModal(); tasks = []; query = ''; $('search').value = '';
  dateSel = ''; $('date-pick').value = ''; $('date-clear').hidden = true;
  locData = null; locPicked.clear(); $('loc-list').innerHTML = ''; $('loc-msg').textContent = ''; $('loc-search').value = '';
  $('bk-body').innerHTML = ''; $('bk-msg').textContent = '';
  logRows = []; logType = ''; logSeq++;
  ['log-from','log-to','log-search'].forEach(x => $(x).value = '');
  $('log-who').innerHTML = '<option value="">Everyone</option>';
  ['log-summary','log-list','log-count'].forEach(x => $(x).innerHTML = '');
  $('view-dash').innerHTML = '';   // don't leave dashboard data on screen for the next person who logs in
  $('app').hidden = true; $('login-screen').hidden = false;
  ready = null; prepareBio(); loginLayout();
}
function start(){
  visit(true);
  $('login-screen').hidden = true; $('app').hidden = false;
  $('app').classList.toggle('solo', me.role !== 'admin');     // only Jobs: no bottom menu needed
  $('who').textContent = me.name + ' · ' + {lead:'Tech Lead', tech:'Technician', admin:'Office'}[me.role];
  // Dashboard and People are for the Office (admin) role only
  document.querySelector('[data-view=dash]').hidden = me.role !== 'admin';
  document.querySelector('[data-view=people]').hidden = me.role !== 'admin';
  document.querySelector('[data-view=locs]').hidden = me.role !== 'admin';
  document.querySelector('[data-view=backup]').hidden = me.role !== 'admin';
  document.querySelector('[data-view=log]').hidden = me.role !== 'admin';
  filter = 'Open'; tab = TABS[0][0];
  dateSel = ''; $('date-pick').value = ''; $('date-clear').hidden = true;
  $('date-bar').hidden = !canFilterDates();
  show('jobs', true);
  netBar(); flush(); syncStatus(); storageStatus(true); startAlerts();
  $('leave-btn').hidden = me.role === 'tech';
  loadLeaves().then(() => { if (me && tasks.length) renderList(); });
  loadPins();
}
function show(v, first){
  // Guard: only admins can ever open the dashboard or people views
  if ((v === 'dash' || v === 'people' || v === 'locs' || v === 'backup' || v === 'log') && (!me || me.role !== 'admin')) v = 'jobs';
  view = v;
  ['jobs','dash','people','locs','backup','log'].forEach(x => $('view-' + x).hidden = x !== v);
  document.querySelectorAll('[data-view]').forEach(b => b.classList.toggle('active', b.dataset.view === v));
  if (v === 'jobs') loadTasks(false, first);
  if (v === 'dash') loadDashboard();
  if (v === 'people') loadPeople();
  if (v === 'locs') loadLocations();
  if (v === 'backup') loadBackup();
  if (v === 'log'){
    if (!$('log-from').value && !$('log-to').value) $('log-from').value = $('log-to').value = colomboDay();
    loadLog(false);
  }
}

/* ---------- fingerprint / face login (passkeys) ---------- */
let bioReady = false;                 // does this phone have a usable sensor or screen lock?
const recall = k => { try{ return JSON.parse(localStorage.getItem(k)); }catch(e){ return null; } };
const remember = (k, v) => { try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} };
const listed = (k, name) => (recall(k) || []).includes(name);
const addTo = (k, name) => { if (!listed(k, name)) remember(k, (recall(k) || []).concat(name)); };
const removeFrom = (k, name) => remember(k, (recall(k) || []).filter(n => n !== name));

async function passkey(body){
  const res = await fetch(SUPABASE_URL + '/functions/v1/passkey', {
    method:'POST', headers:{ apikey: SUPABASE_KEY, 'Content-Type':'application/json' }, body: JSON.stringify(body)
  });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data) throw new Error('Fingerprint login is not available right now. Use your PIN.');
  if (data.error) throw new Error(data.error);
  return data;
}
const bioMessage = e => e.name === 'NotAllowedError' ? 'Cancelled. Try again or use your PIN.' : e.message;
const deviceName = () => (navigator.userAgent.match(/iPhone|iPad|Android|Windows|Macintosh/) || ['Device'])[0];

/* fingerprint first once this phone is set up for the chosen name */
function loginLayout(){
  const quick = bioReady && listed('tt-passkey', $('login-name').value);
  $('pin-box').hidden = quick; $('use-pin').hidden = !quick;
  $('bio-btn').classList.toggle('second', !quick);
}
/* ask the server for the fingerprint challenge early, so the sensor opens as soon as the button is tapped */
let ready = null;
function prepareBio(){
  if (!bioReady || me) return;
  const name = $('login-name').value;
  if (ready && ready.name === name && Date.now() - ready.at < 240000) return ready.promise;   // server keeps it 5 minutes
  const item = ready = { name, at: Date.now(), promise: passkey({ action:'login_options', name }) };
  item.promise.catch(() => { if (ready === item) ready = null; });
  return item.promise;
}
async function bioLogin(){
  showError(''); $('bio-btn').disabled = true;
  try{
    const name = $('login-name').value;
    const o = await prepareBio();
    ready = null;                                  // each challenge works once
    const response = await SimpleWebAuthnBrowser.startAuthentication({ optionsJSON: o.options });
    $('bio-btn').textContent = 'Logging in…';
    const r = await passkey({ action:'login_verify', name, challengeId: o.challengeId, response });
    await replaceUser(r.name); me = r;
    store.set(me); addTo('tt-passkey', me.name); remember('tt-last', me.name); $('login-pin').value = ''; start();
  }catch(e){ showError(bioMessage(e)); }
  $('bio-btn').textContent = 'Log in with fingerprint / face';
  $('bio-btn').disabled = false;
  prepareBio();                                    // ready for another try
}
async function bioSetup(){
  const o = await passkey({ action:'register_options', token: me.token });
  try{
    const response = await SimpleWebAuthnBrowser.startRegistration({ optionsJSON: o.options });
    await passkey({ action:'register_verify', token: me.token, challengeId: o.challengeId, response, device: deviceName() });
  }catch(e){ if (e.name !== 'InvalidStateError') throw e; }   // InvalidStateError: this phone is already set up
  addTo('tt-passkey', me.name);
}
function bioButton(id){
  $(id).onclick = async () => {
    $(id).disabled = true; $('modal-msg').textContent = 'Follow the message on your phone…';
    try{ await bioSetup(); $('modal-msg').textContent = 'Done. Next time, use your fingerprint or face.'; $(id).hidden = true; }
    catch(e){ $(id).disabled = false; $('modal-msg').textContent = bioMessage(e); }
  };
}
/* ask once per person on each phone, right after a PIN login */
function offerBio(){
  if (!bioReady || listed('tt-passkey', me.name) || listed('tt-passkey-no', me.name)) return;
  const name = me.name;
  openModal(`<h2>Log in faster next time?</h2><div class="addr">Use this phone's fingerprint or face instead of the PIN. Say yes only on your own phone.</div>
    <button class="primary" id="bio-yes">Yes, set up</button><button class="ghost" id="bio-no">Not now</button><div id="modal-msg"></div>`);
  bioButton('bio-yes');
  $('bio-no').onclick = () => { addTo('tt-passkey-no', name); closeModal(); };
}
async function initBio(){
  try{ bioReady = SimpleWebAuthnBrowser.browserSupportsWebAuthn() && await SimpleWebAuthnBrowser.platformAuthenticatorIsAvailable(); }
  catch(e){ bioReady = false; }       // library did not load: PIN login still works
  $('bio-btn').hidden = !bioReady;
}

/* ---------- job list: 50 at a time ---------- */
async function loadTasks(append, pickTab){
  const mine = ++seq;
  if (!append && !tasks.length) $('list').innerHTML = '<div class="skel"></div>'.repeat(4);
  try{
    const args = { p_tab: tab, p_status: filter, p_search: query, p_offset: append ? tasks.length : 0 };
    if (canFilterDates() && dateSel){              // only sent when a date is picked, so the server call is unchanged otherwise
      args.p_from = dateSel;
      args.p_to = dateSel;
    }
    const r = await call('app_tasks', args);
    if (mine !== seq) return;                      // a newer request replaced this one
    if (pickTab && !r.counts[tab]){
      const t = TABS.find(x => r.counts[x[0]]);
      if (t){ tab = t[0]; return loadTasks(false); }
    }
    const fresh = !append && !tasks.length;        // animate a new list, not the background refresh
    if (!append && !query && !dateSel) keepList(tab, filter, r);
    r.tasks.forEach(overlay);
    tasks = append ? tasks.concat(r.tasks) : r.tasks; total = r.total;
    renderTabs(r.counts); renderList(fresh);
    netBar(); prefetch();
  }catch(e){
    if (!me || mine !== seq) return;
    if (e.offline && !append) showSaved(); else $('count-line').textContent = 'Could not load: ' + e.message;
  }
}
function renderTabs(counts){
  $('tabs').hidden = $('filters').hidden = !!query;
  $('tabs').innerHTML = TABS.map(([k,l]) => `<button data-tab="${k}" class="${k===tab?'active':''}"><span>${l}</span><span class="count">${counts[k]||0}</span></button>`).join('');
  const f = ['Open','Due','Unassigned','Pending','Need Workshop Attention','Need Further Attention','Completed','Closed','All'];
  if (me.role === 'admin') f.splice(1, 0, 'No tech lead');
  $('filters').innerHTML = f.map(s => `<button data-filter="${s}" class="${s===filter?'active':''}">${s === 'Due' ? '⏰ Urgent / Due' : s}</button>`).join('');
}
function refOf(t){
  if (t.sub_category === 'Service Agreement') return t.serial ? ['Serial', t.serial] : ['SA No', t.ref_no];
  if (t.sub_category === 'Breakdown') return [t.category === 'Non-POS' ? 'BR Code' : 'TID Number', t.ref_no];
  return ['TID', t.ref_no];
}
function renderList(fresh){
  const range = (canFilterDates() && dateSel) ? ` · ${dateSel}` : '';
  $('count-line').textContent = total ? `Showing ${tasks.length} of ${total} job${total===1?'':'s'}${range}` : '';
  let last = null, html = '';
  const hot = t => t.priority === 'Urgent' && !done(t.status);
  tasks.sort((a, b) => hot(b) - hot(a));             // urgent first; everything else keeps its order
  tasks.forEach((t, i) => {
    const loc = hot(t) ? '🔥 Urgent' : t.location || 'No Location';
    if (loc !== last){ html += `<div class="location-title${hot(t) ? ' hot' : ''}"><span>${esc(loc)}</span></div>`; last = loc; }
    const [label, value] = refOf(t);
    html += `<div class="task-card${fresh && i < 12 ? ' enter' : ''}${t.priority === 'Urgent' && !done(t.status) ? ' urgent' : ''}" style="--n:${i}" data-s="${esc(t.status.replace(/\s+/g,''))}" data-i="${i}">
      <div class="top"><div><div class="merchant">${esc(t.merchant_name || '(no name)')}</div>
        <div class="meta">${esc(t.sub_category)}${t.machine_type ? ' · ' + esc(t.machine_type) : ''}${hot(t) && t.location ? ' · ' + esc(t.location) : ''}</div></div>
        <span class="status-chip status-${esc(t.status.replace(/\s+/g,''))}">${esc(t.status)}</span></div>
      ${value ? `<div class="ref-row"><span class="ref-label">${label}:</span><span class="ref-value">${esc(value)}</span>
        <button type="button" class="copy-btn" data-copy="${esc(value)}" title="Copy" style="width:auto;padding:0 6px;font-size:11px">Copy</button></div>` : ''}
      ${dueTags(t)}
      <div class="bottom"><span>${esc(t.task_code)}${t.technician ? ' · ' + esc(t.technician) : ''}</span>
        <span class="${t.delay_days > 3 ? 'delay-flag' : ''}">${t.delay_days == null ? '' : t.delay_days + (t.delay_days > 3 ? 'd overdue' : 'd')}</span></div>
      ${t.technician && !['Completed','Closed'].includes(t.status) ? `<button type="button" class="done-btn" data-done="${i}">✓ Mark completed</button>` : ''}
      ${me.role !== 'tech' && !done(t.status) ? `<button type="button" class="urgent-btn${t.priority === 'Urgent' ? ' on' : ''}" data-urgent="${i}">${t.priority === 'Urgent' ? 'Remove urgent' : '🔥 Mark urgent'}</button>` : ''}
    </div>`;
  });
  $('list').innerHTML = html || '<div class="empty">No jobs here.</div>';
  $('more').hidden = tasks.length >= total;
}

/* ---------- offline: saved lists and waiting updates ---------- */
const done = s => ['Completed','Closed'].includes(s);
const myCache = () => { const c = recall('tt-cache'); return c && c.user === me.name ? c : { user: me.name, lists: {} }; };
function keepList(tb, f, r){
  const c = myCache();
  c.lists[tb + '|' + f] = { tasks: r.tasks, total: r.total, at: Date.now() };
  c.counts = r.counts;
  remember('tt-cache', c);
}
/* technicians and leads: keep the open jobs of every tab, so they are there without signal */
let prefetched = 0;
async function prefetch(){
  if (me.role === 'admin' || Date.now() - prefetched < 600000) return;
  prefetched = Date.now();
  const user = me.name;
  try{
    for (const [tb] of TABS){
      let all = [], r;
      do{
        r = await call('app_tasks', { p_tab: tb, p_status:'Open', p_search:'', p_offset: all.length });
        all = all.concat(r.tasks);
      } while (r.tasks.length && all.length < Math.min(r.total, 300));
      if (!me || me.name !== user) return;
      keepList(tb, 'Open', { tasks: all, total: all.length, counts: r.counts });
    }
  }catch(e){ prefetched = 0; }
}
function showSaved(){
  const c = myCache(), words = query.toLowerCase();
  const exact = c.lists[tab + '|' + filter];
  let list;
  if (!words && !dateSel && exact) list = exact.tasks;
  else {
    const byId = new Map();
    Object.entries(c.lists).forEach(([k, v]) => { if (words || k.startsWith(tab + '|')) v.tasks.forEach(t => byId.set(t.id, t)); });
    list = [...byId.values()].filter(t => words ? Object.values(t).join(' ').toLowerCase().includes(words)
      : filter === 'All' || (filter === 'Open' ? !done(t.status) : filter === 'Due' ? !done(t.status) && (t.priority === 'Urgent' || (t.due_date && t.due_date <= colomboDay())) : t.status === filter));
    if (dateSel) list = list.filter(t => String(t.date_assigned).slice(0, 10) === dateSel);
  }
  list = list.map(t => overlay(Object.assign({}, t)));
  if (!words && filter === 'Open') list = list.filter(t => !done(t.status));
  tasks = list; total = list.length;
  renderTabs(c.counts || {}); renderList();
  const at = Math.max(0, ...Object.values(c.lists).map(v => v.at));
  $('count-line').textContent = at ? `No connection. Showing ${total} saved job(s) from ${logTime(at)}.` : 'No connection, and no saved jobs on this phone yet.';
  netBar();
}

const queue = () => recall('tt-queue') || [];
const mine = () => me ? queue().filter(q => q.user === me.name) : [];
function putItem(item){
  const list = queue(), i = list.findIndex(q => q.qid === item.qid);
  if (i < 0) list.push(item); else list[i] = item;
  try{ localStorage.setItem('tt-queue', JSON.stringify(list)); return true; }catch(e){ return false; }
}
const dropItem = id => remember('tt-queue', queue().filter(q => q.qid !== id));
const FIELDS = { p_status:'status', p_technician:'technician', p_tech_lead:'tech_lead' };
/* show waiting changes on top of what the server or the saved list says */
function overlay(t){
  mine().forEach(q => {
    if (q.args.p_id === t.id && !q.problem) Object.entries(FIELDS).forEach(([a, f]) => { if (q.args[a]) t[f] = q.args[a]; });
  });
  return t;
}
function netBar(){
  const bar = $('net-bar'), list = mine().filter(q => !(navigator.onLine && q.holdUntil > Date.now())), bad = list.filter(q => q.problem).length, wait = list.length - bad;
  const off = !navigator.onLine;
  bar.hidden = !me || !(off || wait || bad);
  bar.className = 'net-bar ' + (bad ? 'bad' : 'warn');
  bar.innerHTML = (off ? 'Offline. ' : '') + (wait ? `${wait} update(s) waiting to send. ` : '') +
    (bad ? `${bad} update(s) not saved. <button type="button" data-review>Review</button>` : '');
}

/* show the change at once; the update stays on the phone until the server has it */
function saveJob(t, args, note, sign){
  const item = { qid: Date.now() + '-' + Math.random().toString(36).slice(2), user: me.name, at: Date.now(), args: Object.assign({}, args),
    before: { id: t.id, task_code: t.task_code, status: t.status, technician: t.technician, tech_lead: t.tech_lead, merchant_name: t.merchant_name },
    late: !navigator.onLine || mine().some(q => q.args.p_id === t.id) };
  if (sign) item.sign = Object.assign({ p_id: String(t.id) }, sign);
  if (!putItem(item)){ toast('NOT saved: the phone storage is full or blocked'); return; }
  seq++;                                             // ignore any list request already on its way
  if (args.p_status === 'Completed' && t.status !== 'Completed') celebrate(t);
  Object.entries(FIELDS).forEach(([a, f]) => { if (args[a]) t[f] = args[a]; });
  if (!query && filter === 'Open' && done(t.status)){
    const i = tasks.indexOf(t);
    if (i >= 0){ tasks.splice(i, 1); total--; }
  }
  if (done(args.p_status) && !done(before(item).status)){
    item.holdUntil = Date.now() + 6000; putItem(item);
    renderList(); netBar(); undoToast(item);
    return setTimeout(flush, 6100);
  }
  renderList(); netBar(); toast(navigator.onLine ? 'Saving…' : 'Saved on this phone. It will be sent later.');
  flush();
}
const before = item => item.before;
/* a completion waits a few seconds, so a wrong tap can be taken back */
function undoToast(item){
  toast(item.args.p_status === 'Closed' ? 'Marked closed' : 'Marked completed');
  const t = $('toast'), b = document.createElement('button');
  b.textContent = 'Undo'; t.appendChild(b); t.style.pointerEvents = 'auto';
  clearTimeout(toastWait); toastWait = setTimeout(() => t.classList.remove('show'), 5800);
  b.onclick = () => {
    if (!mine().some(q => q.qid === item.qid)) return toast('Already sent');
    dropItem(item.qid); netBar(); toast('Undone');
    tasks = []; loadTasks(false);
  };
}
/* the oldest update that may be sent now; later updates of a waiting job wait too */
function nextItem(){
  const waiting = new Set();
  return mine().find(q => {
    if (q.problem) return false;
    if (q.holdUntil > Date.now() || waiting.has(q.args.p_id)){ waiting.add(q.args.p_id); return false; }
    return true;
  });
}
async function findJob(b){
  for (let offset = 0; ; ){
    const r = await call('app_tasks', { p_tab: tab, p_status:'All', p_search: b.task_code, p_offset: offset });
    const t = r.tasks.find(x => x.id === b.id);
    offset += r.tasks.length;
    if (t || !r.tasks.length || offset >= r.total) return t;
  }
}
let flushing = false;
async function flush(){
  if (flushing || !me || !navigator.onLine) return netBar();
  flushing = true;
  let sent = 0;
  try{
    let item;
    while (me && (item = nextItem())){
      const b = item.before, args = Object.assign({}, item.args), name = b.merchant_name || b.task_code;
      try{
        if (item.late){
          // it is old news: send only what was really changed, and do not undo someone else's change
          Object.entries(FIELDS).forEach(([a, f]) => { if (args[a] === b[f]) args[a] = ''; });
          const now = await findJob(b);
          if (!me) break;
          if (!now && !item.force){ item.problem = 'This job is no longer in your list.'; putItem(item); continue; }
          if (now){
            const same = Object.entries(FIELDS).every(([a, f]) => !args[a] || now[f] === args[a]);
            const hasNote = !args.p_note || String(now.notes || '').includes(args.p_note);
            if (item.tried && same && hasNote){ dropItem(item.qid); sent++; continue; }   // it did arrive the first time
            const clash = Object.entries(FIELDS).find(([a, f]) => args[a] && now[f] !== b[f] && now[f] !== args[a]);
            if (clash && !item.force){ item.problem = `Someone else changed it to "${now[clash[1]] || 'blank'}" in the meantime.`; putItem(item); continue; }
            if (item.tried && args.p_note && hasNote) args.p_note = '';
          }
          if (args.p_note !== '' || !item.args.p_note) args.p_note = ((args.p_note || '') + ` [done offline ${logTime(item.at)}]`).trim();
        }
        if (item.sign){                              // kept with the update, so it also works without signal
          await call('app_sign', item.sign); delete item.sign; putItem(item);
        }
        item.tried = true; putItem(item);
        const r = await call('app_update', args);
        if (r.error) throw new Error(r.error);
        dropItem(item.qid); sent++; toast('✓ Saved: ' + name);
      }catch(e){
        if (!me) break;                              // logged out: keep it for the next log in
        if (e.offline){ item.late = true; putItem(item); toast('No connection. Kept on this phone.'); break; }
        if (item.late){ item.problem = e.message; putItem(item); continue; }
        dropItem(item.qid);
        toast('NOT saved: ' + name + '. ' + e.message);
        if (item.args.p_note && $('modal-bg').style.display !== 'flex'){   // give the typed note back
          openTask(Object.assign({}, b)); $('m-note').value = item.args.p_note; $('modal-msg').textContent = 'Not saved: ' + e.message;
        }
        sent++;
      }
    }
  } finally { flushing = false; }
  netBar();
  if (sent && me) loadTasks(false);                  // then take the server's version
}
function review(){
  const bad = mine().filter(q => q.problem);
  if (!bad.length) return closeModal();
  openModal(`<h2>Updates not saved</h2>` + bad.map(q => `<div class="log-row"><b>${esc(q.before.merchant_name || q.before.task_code)}</b>
    <div>${esc([q.args.p_status, q.args.p_note].filter(Boolean).join(' · '))}</div>
    <div class="when">${logTime(q.at)} · ${esc(q.problem)}</div>
    <button type="button" class="ghost" data-retry="${q.qid}">Send anyway</button>
    <button type="button" class="ghost" data-discard="${q.qid}">Discard</button></div>`).join('') +
    `<button type="button" class="ghost" data-close>Close</button>`);
}

/* ---------- Sheet sync status (office only) ---------- */
async function syncStatus(){
  const bar = $('sync-bar');
  if (!me || me.role !== 'admin') return bar.hidden = true;
  try{
    const s = await call('app_sync_status');
    if (!me) return;
    const mins = s.last_ok ? Math.floor((Date.now() - new Date(s.last_ok)) / 60000) : null;
    const failed = s.error_at && (!s.last_ok || new Date(s.error_at) > new Date(s.last_ok));
    const ago = mins == null ? 'never' : mins < 1 ? 'just now' : mins < 120 ? mins + ' min ago' : logTime(s.last_ok);
    const bad = failed || mins == null || mins > 15;
    bar.hidden = false; bar.className = 'net-bar' + (bad ? ' bad' : '');
    bar.textContent = bad ? `⚠ Sheet sync problem. Last good sync: ${ago}.${failed ? ' ' + s.last_error : ''}` : `Sheet last synced ${ago}`;
  }catch(e){ if (!e.offline) bar.hidden = true; }
}

/* ---------- storage and nightly backup (office only) ---------- */
let storeAt = 0;
async function storageStatus(now){
  if (!me || me.role !== 'admin' || (!now && Date.now() - storeAt < 600000)) return;
  storeAt = Date.now();
  try{
    const d = await call('app_storage');
    if (!me) return;
    const pct = 100 * d.used / d.limit, mb = b => (b / 1048576).toFixed(0) + ' MB';
    const old = !d.last_backup || Date.now() - new Date(d.last_backup) > 26 * 3600000;
    const warn = [pct >= 80 && `Storage ${Math.round(pct)}% full.`, old && 'No backup in the last day.'].filter(Boolean).join(' ');
    $('store-bar').hidden = !warn; $('store-bar').className = 'net-bar bad'; $('store-bar').textContent = '⚠ ' + warn;
    $('bk-store').innerHTML = `<div class="dash-card"><div class="dash-section-title">Storage</div>
      <div class="meter ${pct >= 90 ? 'bad' : pct >= 80 ? 'warn' : ''}"><div style="width:${Math.min(100, pct)}%"></div></div>
      <div><b>${mb(d.used)} used</b>, ${mb(Math.max(0, d.limit - d.used))} left of ${mb(d.limit)}</div>
      <div class="count-line">Last backup to Google Drive: ${d.last_backup ? logTime(d.last_backup) : 'never'}</div>
      <button type="button" class="ghost" id="purge-btn" ${d.removable && !old ? '' : 'disabled'}>Free up space (${d.removable} old deleted job${d.removable === 1 ? '' : 's'})</button></div>`;
    $('purge-btn').onclick = async () => {
      if (!confirm(`Remove ${d.removable} deleted job(s) for good?\n\nThey can no longer be restored in the app. Copies stay in Google Drive.`)) return;
      $('purge-btn').disabled = true;
      try{ const n = await call('app_purge_archive'); toast(`✓ Removed ${n} job(s)`); loadBackup(); }
      catch(e){ toast('Not removed: ' + e.message); }
    };
  }catch(e){}
}

/* ---------- install to home screen, notifications ---------- */
const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent);
const installed = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const canPush = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
let installEvent = null;
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvent = e; $('install-btn').hidden = false; });
$('install-btn').hidden = !(isIOS && !installed);
$('install-btn').onclick = async () => {
  if (installEvent){ installEvent.prompt(); installEvent = null; $('install-btn').hidden = true; return; }
  openModal(`<h2>Add to home screen</h2><div class="addr">In Safari, tap the Share button, then "Add to Home Screen". Open the app from the new icon.</div><button type="button" class="ghost" data-close>Close</button>`);
};
async function subscribe(){
  const reg = await navigator.serviceWorker.ready;
  const key = Uint8Array.from(atob(VAPID_PUBLIC.replace(/-/g,'+').replace(/_/g,'/')), c => c.charCodeAt(0));
  const sub = await reg.pushManager.getSubscription() || await reg.pushManager.subscribe({ userVisibleOnly:true, applicationServerKey: key });
  await call('app_push_save', { p_sub: sub.toJSON() });
}
function startAlerts(){
  const on = canPush && Notification.permission === 'granted' && listed('tt-alerts', me.name);
  $('alert-btn').hidden = !canPush; $('alert-btn').textContent = on ? 'Alerts on' : 'Alerts';
  if (on) subscribe().catch(() => {});
}
function stopAlerts(){                                // the next person on this phone must not get them
  if (canPush) return navigator.serviceWorker.getRegistration().then(r => r && r.pushManager.getSubscription()).then(s => s && s.unsubscribe()).catch(() => {});
}
$('alert-btn').onclick = async () => {
  try{
    if (await Notification.requestPermission() !== 'granted') return toast('Notifications are blocked in your browser settings');
    await subscribe(); addTo('tt-alerts', me.name); $('alert-btn').textContent = 'Alerts on'; toast('✓ You will be told about new jobs');
  }catch(e){ toast('Could not turn on alerts: ' + e.message); }
};

/* two taps on the card: the first asks, the second saves */
async function quickDone(btn){
  if (!btn.classList.contains('sure')){
    btn.classList.add('sure'); btn.textContent = 'Tap again to confirm';
    setTimeout(() => { if (!btn.disabled){ btn.classList.remove('sure'); btn.textContent = '✓ Mark completed'; } }, 3500);
    return;
  }
  const t = tasks[btn.dataset.done];
  btn.disabled = true;
  // same values the job window sends for this role
  saveJob(t, { p_id: t.id, p_status: 'Completed', p_note: '',
    p_technician: me.role === 'tech' ? '' : t.technician, p_tech_lead: me.role === 'admin' ? t.tech_lead : '' });
}

/* ---------- animations ---------- */
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
function celebrate(t){
  if (calm) return;
  const i = tasks.indexOf(t), card = document.querySelector(`.task-card[data-i="${i}"]`);
  if (i >= 0 && card && view === 'jobs'){                 // the finished card slides away
    const r = card.getBoundingClientRect(), g = card.cloneNode(true);
    g.className = 'task-card ghost-card'; delete g.dataset.i;
    Object.assign(g.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px' });
    g.querySelectorAll('button').forEach(b => b.remove());
    document.body.appendChild(g); setTimeout(() => g.remove(), 600);
  }
  const box = document.createElement('div'), colours = ['#C97A1B','#1E7A4C','#2361A6','#6B4FA0','#F2C14E'];
  box.className = 'party';
  box.innerHTML = '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="48"/><path d="M28 52l15 15 30-32"/></svg>' +
    Array.from({ length: 28 }, (_, n) => {
      const a = n / 28 * 6.283, d = 90 + Math.random() * 110;
      return `<i style="background:${colours[n % 5]};--x:${Math.cos(a)*d}px;--y:${Math.sin(a)*d + 60}px;--r:${Math.random()*720-360}deg"></i>`;
    }).join('');
  document.body.appendChild(box); setTimeout(() => box.remove(), 1400);
  if (navigator.vibrate) navigator.vibrate(60);
}
/* numbers count up and cards arrive one by one */
function animateDashboard(el, first){
  el.querySelectorAll('td').forEach(td => {
    if (/^[\d.]+%$/.test(td.textContent)){ td.style.setProperty('--p', td.textContent); td.className = first ? 'bar grow' : 'bar'; }
  });
  if (!first || calm) return;
  el.querySelectorAll('.dash-card').forEach((c, i) => { c.style.setProperty('--n', i); c.classList.add('enter'); });
  el.querySelectorAll('.stat-tile .value').forEach(v => {
    const end = Number(v.textContent), start = performance.now();
    if (!Number.isFinite(end)) return;
    const step = now => {
      const k = Math.max(0, Math.min(1, (now - start) / 900));
      v.textContent = Math.round(end * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    };
    v.textContent = 0; requestAnimationFrame(step);
  });
}
/* a soft ripple where a button is touched */
document.addEventListener('pointerdown', e => {
  const b = e.target.closest('button');
  if (!b || b.disabled || calm || b.closest('.nav')) return;
  const r = b.getBoundingClientRect(), d = Math.max(r.width, r.height), dot = document.createElement('span');
  dot.className = 'ripple';
  Object.assign(dot.style, { width: d + 'px', height: d + 'px', left: e.clientX - r.left - d/2 + 'px', top: e.clientY - r.top - d/2 + 'px' });
  b.style.overflow = 'hidden'; b.appendChild(dot); setTimeout(() => dot.remove(), 500);
});

/* ---------- priority and due date ---------- */
const dayText = d => new Date(String(d).slice(0, 10) + 'T00:00:00').toLocaleDateString('en-GB', { day:'numeric', month:'short' });
function dueTags(t){
  let out = t.priority === 'Urgent' || t.priority === 'High' ? `<span class="tag-${t.priority}">${t.priority}</span>` : '';
  if (t.due_date && !done(t.status)){
    const late = String(t.due_date).slice(0, 10) < colomboDay();
    out += `<span class="${late ? 'tag-Urgent' : 'tag-due'}">${late ? 'Past due ' : 'Due '}${dayText(t.due_date)}</span>`;
  }
  if (t.technician && !done(t.status) && onLeave(t.technician)) out += '<span class="tag-High">Technician on leave</span>';
  return out ? `<div class="tags">${out}</div>` : '';
}
async function openRules(){
  let rules;
  try{ rules = await call('app_rules'); }catch(e){ return toast(e.message); }
  const TYPES = [['','Any job type'],['New Installation','New Installation'],['Field Visit','Field Visit'],['Field Transfer','Field Transfer'],['Breakdown','Breakdown'],['Service Agreement','Service Agreement']];
  const line = r => `<div class="rule"><input type="text" class="r-bank" placeholder="Any bank / customer" value="${esc(r.bank)}">
    <select class="r-type">${TYPES.map(([v, l]) => `<option value="${v}" ${v === r.sub_category ? 'selected' : ''}>${l}</option>`).join('')}</select>
    <input type="number" class="r-days" min="0" max="365" placeholder="Days" value="${r.days ?? ''}">
    <select class="r-pri">${['Normal','High','Urgent'].map(p => `<option ${p === r.priority ? 'selected' : ''}>${p}</option>`).join('')}</select>
    <button type="button" class="r-del" aria-label="Remove rule">×</button></div>`;
  openModal(`<h2>Due date rules</h2><div class="addr">Days are counted from the assigned date. The most exact rule wins.</div>
    <div id="rules">${(rules.length ? rules : [{ bank:'', sub_category:'Breakdown', priority:'High' }]).map(line).join('')}</div>
    <button type="button" class="ghost" id="r-add">Add a rule</button>
    <div id="modal-actions"><button id="cancel-btn" data-close>Cancel</button><button id="save-btn">Save rules</button></div><div id="modal-msg"></div>`);
  const wire = () => $('modal').querySelectorAll('.r-del').forEach(b => b.onclick = () => b.parentElement.remove());
  wire();
  $('r-add').onclick = () => { $('rules').insertAdjacentHTML('beforeend', line({ bank:'', sub_category:'', priority:'Normal' })); wire(); };
  $('save-btn').onclick = async () => {
    const list = [...$('modal').querySelectorAll('.rule')].filter(r => r.querySelector('.r-days').value !== '').map(r => ({
      bank: r.querySelector('.r-bank').value, sub_category: r.querySelector('.r-type').value,
      days: Number(r.querySelector('.r-days').value), priority: r.querySelector('.r-pri').value }));
    $('modal-msg').textContent = 'Saving…';
    try{ const n = await call('app_save_rules', { p_rules: list }); closeModal(); toast(`✓ Rules saved. ${n} open job(s) updated`); }
    catch(e){ $('modal-msg').textContent = e.message; }
  };
}
function dueEditor(t){
  if (me.role === 'tech') return row('Priority', t.priority) + row('Due', t.due_date && dayText(t.due_date));
  return `<label>Priority and due date</label><div class="due-row"><select id="m-pri">${['Normal','High','Urgent'].map(p => `<option ${p === (t.priority || 'Normal') ? 'selected' : ''}>${p}</option>`).join('')}</select>
    <input type="date" id="m-due" value="${String(t.due_date || '').slice(0, 10)}"></div>
    ${done(t.status) ? '' : `<button type="button" class="urgent-btn${t.priority === 'Urgent' ? ' on' : ''}" id="m-urgent">${t.priority === 'Urgent' ? 'Remove urgent' : '🔥 Mark urgent'}</button>`}`;
}
async function modalUrgent(t){
  if (!navigator.onLine) return $('modal-msg').textContent = 'No connection. Try again when online.';
  const btn = $('m-urgent'), priority = t.priority === 'Urgent' ? 'Normal' : 'Urgent';
  btn.disabled = true;
  try{
    await call('app_set_due', { p_id: String(t.id), p_priority: priority, p_due: t.due_date ? String(t.due_date).slice(0, 10) : null });
    t.priority = priority; renderList();
    $('m-pri').value = priority;
    btn.classList.toggle('on', priority === 'Urgent');
    btn.textContent = priority === 'Urgent' ? 'Remove urgent' : '🔥 Mark urgent';
    toast(priority === 'Urgent' ? '🔥 Marked urgent' : 'Urgent removed');
  }catch(e){ $('modal-msg').textContent = 'NOT saved: ' + e.message; }
  btn.disabled = false;
}

async function toggleUrgent(btn){
  const t = tasks[Number(btn.dataset.urgent)];
  if (!t) return;
  if (!navigator.onLine) return toast('No connection. Try again when online.');
  const priority = t.priority === 'Urgent' ? 'Normal' : 'Urgent';
  btn.disabled = true;
  try{
    await call('app_set_due', { p_id: String(t.id), p_priority: priority, p_due: t.due_date ? String(t.due_date).slice(0, 10) : null });
    t.priority = priority; renderList();
    toast(priority === 'Urgent' ? '🔥 Marked urgent' : 'Urgent removed');
  }catch(e){ btn.disabled = false; toast('NOT saved: ' + e.message); }
}

/* ---------- maps: exact shop locations ---------- */
let pins = {};
const clean = v => String(v || '').replace(/\s+/g, ' ').trim();
const pinKey = t => (clean(t.merchant_name) || clean(t.address)) ? (clean(t.merchant_name) + '|' + clean(t.address)).toLowerCase() : '';
async function loadPins(){
  try{ const p = await call('app_pins'); if (me){ pins = p || {}; remember('tt-pins', pins); } }
  catch(e){ pins = recall('tt-pins') || {}; }
}
function mapText(t){
  const parts = [clean(t.merchant_name), clean(t.address)].filter(Boolean);
  const town = clean(t.location);
  if (town && !clean(t.address).toLowerCase().includes(town.toLowerCase())) parts.push(town);
  return parts.length ? parts.concat('Sri Lanka').join(', ') : '';
}
function mapBox(t){
  const key = pinKey(t), pin = key && pins[key];
  const q = encodeURIComponent(pin ? pin.lat + ',' + pin.lng : mapText(t));
  const link = (href, text) => `<a class="map-link" target="_blank" rel="noopener" href="${href}">${text}</a>`;
  let out = q ? `<div class="map-row">${link('https://www.google.com/maps/dir/?api=1&destination=' + q, '🧭 Directions')}${link('https://www.google.com/maps/search/?api=1&query=' + q, 'Open in Google Maps')}</div>` : '';
  if (!key) return out;
  out += `<div class="count-line">${pin ? `✓ Exact location saved${pin.by ? ' by ' + esc(pin.by) : ''}${pin.on ? ' on ' + dayText(pin.on) : ''}` : 'Searching by name and address. Save the exact location for next time.'}</div>`;
  out += `<div class="map-row"><button type="button" class="ghost" data-pin="here">📍 I am at the shop</button><button type="button" class="ghost" data-pin="paste">Paste location</button>${pin && me.role !== 'tech' ? '<button type="button" class="ghost" data-pin="remove">Remove</button>' : ''}</div>`;
  return out;
}
/* accepts "6.0329, 80.2168" or a full Google Maps address */
function readPoint(text){
  let v = String(text || '');
  try{ v = decodeURIComponent(v); }catch(e){}
  const n = '(-?\\d{1,3}\\.\\d{3,})';
  const m = v.match(new RegExp('!3d' + n + '!4d' + n)) || v.match(new RegExp('[?&](?:q|query|destination|ll)=' + n + ',\\s*\\+?' + n))
    || v.match(new RegExp('@' + n + ',' + n)) || v.match(new RegExp('^\\s*' + n + '\\s*,\\s*' + n + '\\s*$'));
  if (!m) return null;
  const lat = Number(m[1]), lng = Number(m[2]);
  return Math.abs(lat) <= 90 && Math.abs(lng) <= 180 ? { lat, lng } : null;
}
function wireMap(t){
  const box = $('m-map');                          // stays tied to this job if another is opened
  const say = m => $('modal-msg').textContent = m;
  const redraw = () => { box.innerHTML = mapBox(t); wireMap(t); };
  const save = async (lat, lng) => {
    try{
      await call('app_pin_set', { p_key: pinKey(t), p_lat: lat, p_lng: lng });
      pins[pinKey(t)] = { lat, lng, by: me.name, on: colomboDay() }; remember('tt-pins', pins);
      say(''); redraw(); toast('📍 Exact location saved');
    }catch(e){ say('NOT saved: ' + e.message); }
  };
  box.querySelectorAll('[data-pin]').forEach(b => b.onclick = async () => {
    if (!navigator.onLine) return toast('No connection. Try again when online.');
    const what = b.dataset.pin;
    if (what === 'remove'){
      if (!confirm('Remove the saved location for this shop?')) return;
      try{ await call('app_pin_remove', { p_key: pinKey(t) }); delete pins[pinKey(t)]; remember('tt-pins', pins); redraw(); }
      catch(e){ say(e.message); }
      return;
    }
    if (what === 'paste'){
      const text = prompt('In Google Maps, press and hold on the shop, copy the two numbers, and paste them here.');
      if (text === null) return;
      const pt = readPoint(text);
      if (!pt) return say('Could not read it. Paste the two numbers, like 6.0329, 80.2168 (short links do not work).');
      if ((pt.lat < 5.7 || pt.lat > 10 || pt.lng < 79.4 || pt.lng > 82.1) && !confirm('This point is outside Sri Lanka. Save anyway?')) return;
      return save(pt.lat, pt.lng);
    }
    if (!navigator.geolocation) return say('This phone cannot give a location.');
    if (pins[pinKey(t)] && !confirm('Replace the saved location with where you are now?')) return;
    b.disabled = true; say('Finding your location…');
    navigator.geolocation.getCurrentPosition(pos => {
      const c = pos.coords; b.disabled = false; say('');
      if (c.accuracy > 100 && !confirm(`The phone is only sure to about ${Math.round(c.accuracy)} metres. Save anyway?`)) return;
      save(Number(c.latitude.toFixed(6)), Number(c.longitude.toFixed(6)));
    }, err => { b.disabled = false; say(err.code === 1 ? 'Location is blocked. Allow location for this app and try again.' : 'Could not find your location. Try again near a door or outside.'); },
    { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 });
  });
}

/* ---------- technician leave ---------- */
let leaveList = [];
const onLeave = (name, day = colomboDay()) => leaveList.find(l => l.name === name && l.from <= day && l.to >= day);
async function loadLeaves(){
  try{ const list = await call('app_leaves'); if (me){ leaveList = list; remember('tt-leaves', list); } }
  catch(e){ leaveList = recall('tt-leaves') || []; }
}
function openLeave(){
  const mayMark = names.filter(n => n.role === 'tech' || (me.role === 'admin' && n.role === 'lead')).map(n => n.name);
  openModal(`<h2>Leave</h2><label>Who</label><select id="lv-name">${opts(mayMark, '', 'Choose…')}</select>
    <div class="due-row"><div><label>From</label><input type="date" id="lv-from" value="${colomboDay()}"></div><div><label>To</label><input type="date" id="lv-to" value="${colomboDay()}"></div></div>
    ${me.role === 'lead' ? '<div class="addr">You can mark your own technicians.</div>' : ''}
    <button type="button" class="primary" id="lv-add">Mark on leave</button><div id="modal-msg"></div>
    <label>Now and coming</label>${leaveList.map(l => `<div class="log-row"><b>${esc(l.name)}</b> · ${dayText(l.from)}${l.to !== l.from ? ' to ' + dayText(l.to) : ''}
      <button type="button" class="lv-del" data-lv="${l.id}">Remove</button></div>`).join('') || '<div class="count-line">Nobody.</div>'}
    <button type="button" class="ghost" data-close>Close</button>`);
  const change = async (fn, args) => {
    try{ await call(fn, args); await loadLeaves(); openLeave(); renderList(); }
    catch(e){ $('modal-msg').textContent = e.message; }
  };
  $('lv-add').onclick = () => $('lv-name').value ? change('app_add_leave', { p_name: $('lv-name').value, p_from: $('lv-from').value, p_to: $('lv-to').value })
    : ($('modal-msg').textContent = 'Choose a person first.');
  $('modal').querySelectorAll('[data-lv]').forEach(b => b.onclick = () => change('app_del_leave', { p_id: Number(b.dataset.lv) }));
}

/* ---------- customer sign-off (optional) ---------- */
function signBox(t){
  const box = $('m-sign');
  box.innerHTML = `<button type="button" class="ghost" id="sg-open">✍ Customer sign-off (optional)</button><div id="sg-old" class="count-line"></div>
    <div id="sg-pad" hidden><input type="text" id="sg-name" placeholder="Customer name" maxlength="100"><canvas id="sg-canvas" width="400" height="150"></canvas>
    <button type="button" class="link" id="sg-clear">Clear signature</button></div>`;
  const canvas = $('sg-canvas'), g = canvas.getContext('2d');
  let drawing = false;
  const at = e => { const r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) * canvas.width / r.width, (e.clientY - r.top) * canvas.height / r.height]; };
  canvas.onpointerdown = e => { drawing = true; canvas.setPointerCapture(e.pointerId); g.beginPath(); g.moveTo(...at(e)); };
  canvas.onpointermove = e => { if (!drawing) return; g.lineWidth = 2.5; g.lineCap = 'round'; g.strokeStyle = '#10233A'; g.lineTo(...at(e)); g.stroke(); canvas.dataset.signed = '1'; };
  canvas.onpointerup = canvas.onpointercancel = () => drawing = false;
  $('sg-clear').onclick = () => { g.clearRect(0, 0, canvas.width, canvas.height); delete canvas.dataset.signed; };
  $('sg-open').onclick = () => { $('sg-pad').hidden = !$('sg-pad').hidden; };
  const old = $('sg-old');
  if (navigator.onLine) call('app_signoff', { p_id: String(t.id) }).then(s => {
    if (s) old.innerHTML = `Signed: <b>${esc(s.customer || '(no name)')}</b> · ${logTime(s.at)}${s.signature && s.signature.startsWith('data:image/png;base64,') ? `<img class="sig" alt="Customer signature" src="${esc(s.signature)}">` : ''}`;
  }).catch(() => {});
}
function readSign(){
  const canvas = $('sg-canvas');
  if (!canvas) return null;
  const customer = $('sg-name').value.trim(), signature = canvas.dataset.signed ? canvas.toDataURL('image/png') : '';
  return customer || signature ? { p_customer: customer, p_signature: signature } : null;
}

/* ---------- update a job ---------- */
function openModal(html){
  $('modal').innerHTML = html; $('modal-bg').style.display = 'flex';
  $('modal').scrollTop = 0;                        // always start at the top
  document.body.style.overflow = 'hidden';         // the list behind must not scroll
}
function closeModal(){ $('modal-bg').style.display = 'none'; document.body.style.overflow = ''; }
let pressedOutside = false;                        // a scroll or text drag that ends outside must not close it
document.addEventListener('pointerdown', e => pressedOutside = e.target.id === 'modal-bg');
const opts = (list, sel, blank) => `<option value="">${blank}</option>` +
  list.map(n => `<option value="${esc(n)}" ${n===sel?'selected':''}>${esc(n)}</option>`).join('');
const row = (k, v) => v ? `<div class="field-row"><span>${k}:</span><span>${esc(v)}</span></div>` : '';

function openTask(t){
  const [label, value] = refOf(t);
  const techs = names.filter(n => n.role === 'tech').map(n => n.name);
  if (me.role === 'lead') techs.unshift(me.name);
  const leads = names.filter(n => n.role === 'lead').map(n => n.name);
  openModal(`<h2>${esc(t.merchant_name || t.task_code)}</h2><div class="addr">${esc(t.address)}</div>
    <div id="m-map">${mapBox(t)}</div>
    ${row('Job', t.task_code)}${row('Category', t.category + ' — ' + t.sub_category)}${row('Bank/Customer', t.bank_customer)}
    ${row(label, value)}${t.sub_category==='Service Agreement' && t.serial ? row('SA No', t.ref_no) : ''}
    ${row('Machine', t.machine_type)}${row('Trackable SR ID', t.trackable_sr_id)}${row('Assigned on', t.date_assigned)}
    ${row('Tech Lead', t.tech_lead || '—')}${row('Technician', t.technician || 'Unassigned')}
    ${me.role === 'admin' ? `<label>Tech lead</label><select id="m-lead">${opts(leads, t.tech_lead, 'Choose tech lead…')}</select>` : ''}
    ${me.role !== 'tech' ? `<label>Technician</label><select id="m-tech">${opts(me.role==='admin' ? techs.concat(leads) : techs, t.technician, 'Choose technician…')}</select>` : ''}
    ${dueEditor(t)}
    <label>Status</label><div class="status-options">${SET_STATUSES.map(s => `<button type="button" data-status="${s}" class="${s===t.status?'selected':''}">${s}</button>`).join('')}</div>
    ${t.notes ? `<div class="notes-old">${esc(t.notes)}</div>` : ''}
    <div id="m-sign"></div>
    <label>Add a note</label><div class="quick">${QUICK.map(q => `<button type="button" data-quick="${q}">${q}</button>`).join('')}</div><textarea id="m-note" rows="3" placeholder="Reason for delay, parts needed…"></textarea>
    <div id="modal-actions"><button id="cancel-btn" data-close>Cancel</button><button id="save-btn">Save update</button></div>
    <div id="modal-msg"></div>
    ${me.role === 'admin' ? '<button type="button" class="remove-btn" id="job-remove">Remove this job</button>' : ''}
    ${me.role === 'admin' ? '<label>History</label><div id="m-log" class="count-line">Loading…</div>' : ''}`);
  $('modal').querySelectorAll('[data-quick]').forEach(b => b.onclick = () => {
    const n = $('m-note'); n.value = (n.value.trim() ? n.value.trim() + '. ' : '') + b.dataset.quick;
  });
  showPast(t);
  wireMap(t);
  signBox(t);
  if ($('m-urgent')) $('m-urgent').onclick = () => modalUrgent(t);
  if ($('job-remove')) $('job-remove').onclick = () => removeJob(t);
  if ($('m-tech')){
    $('m-tech').querySelectorAll('option').forEach(o => { if (o.value && onLeave(o.value)) o.textContent = o.value + ' (on leave)'; });
  }
  if (me.role === 'admin'){
    const box = $('m-log');                          // stays tied to this job if another is opened
    call('app_job_log', { p_id: String(t.id) })
      .then(list => box.innerHTML = list.map(x => logCard(x, false)).join('') || 'Nothing recorded yet.')
      .catch(e => box.textContent = 'Could not load: ' + e.message);
  }
  let status = '';
  $('modal').querySelectorAll('[data-status]').forEach(b => b.onclick = () => {
    $('modal').querySelectorAll('[data-status]').forEach(x => x.classList.remove('selected'));
    b.classList.add('selected'); status = b.dataset.status;
  });
  $('save-btn').onclick = () => {
    const note = $('m-note').value;
    if (['Need Workshop Attention','Need Further Attention','Closed'].includes(status) && status !== t.status && !note.trim()){
      $('modal-msg').textContent = 'Please add a short reason first.'; $('m-note').focus(); return;
    }
    const args = { p_id: t.id, p_status: status,
      p_technician: $('m-tech') ? $('m-tech').value : '', p_tech_lead: $('m-lead') ? $('m-lead').value : '', p_note: note };
    const tech = args.p_technician;
    if (tech && tech !== t.technician && onLeave(tech) && !confirm(`${tech} is on leave today. Assign anyway?`)) return;
    if ($('m-pri') && ($('m-pri').value !== (t.priority || 'Normal') || $('m-due').value !== String(t.due_date || '').slice(0, 10))){
      const due = { p_id: String(t.id), p_priority: $('m-pri').value, p_due: $('m-due').value || null };
      t.priority = due.p_priority; t.due_date = due.p_due;
      call('app_set_due', due).catch(e => toast('Due date NOT saved: ' + e.message));
    }
    const sign = readSign();
    closeModal(); saveJob(t, args, note, sign);
  };
}

const QUICK = ['Customer closed','Customer not reachable','Waiting for parts','Machine taken to workshop','Replaced machine','Tested OK'];
/* other jobs for the same TID or serial number (only those this person is allowed to see) */
async function showPast(t){
  const key = t.serial || t.ref_no;
  if (!key || !navigator.onLine) return;
  const box = document.createElement('div');
  $('modal').querySelector('.addr').after(box);
  try{
    const r = await call('app_tasks', { p_tab: tab, p_status:'All', p_search: key, p_offset: 0 });
    const past = r.tasks.filter(x => x.id !== t.id && (t.serial ? x.serial === t.serial : x.ref_no === t.ref_no));
    if (!past.length) return;
    box.className = 'past';
    box.innerHTML = `<b>⚠ ${past.length} other job(s) for this ${t.serial ? 'serial number' : 'number'}</b>` +
      past.slice(0, 3).map(x => `<div>${esc(x.task_code)} · ${esc(x.status)}${x.date_assigned ? ' · ' + esc(String(x.date_assigned).slice(0, 10)) : ''}</div>`).join('');
  }catch(e){}
}

/* ---------- dashboard (admin only) ---------- */
async function loadDashboard(){
  if (!me || me.role !== 'admin') return;
  const el = $('view-dash');
  if (!el.innerHTML) el.innerHTML = '<div class="empty">Loading…</div>';
  try{
    const d = await call('app_dashboard');
    const first = !el.querySelector('.dash-card');
    const order = ['Total Tasks','Completed','Closed','Pending','Unassigned','Need Workshop Attention','Need Further Attention','Assigned Today','Completed Today','Currently Open','Overdue (Open)'];
    const tiles = o => '<div class="stat-grid">' + order.filter(k => k in o).map(k => [k, o[k]]).map(([k,v]) => `<div class="stat-tile"><div class="label">${k}</div><div class="value">${v}</div></div>`).join('') + '</div>';
    const table = (title, head, kind, cells) => `<div class="dash-card"><div class="dash-section-title">${title}</div><div class="dash-table-wrap"><table class="dash-table">
      <tr>${head.concat(['Total','Completed','Pending','% Complete','Overdue']).map(h => `<th>${h}</th>`).join('')}</tr>
      ${d.groups.filter(g => g.kind === kind).map(g => `<tr>${cells(g).map(c => `<td>${esc(c)}</td>`).join('')}<td>${g.total}</td><td>${g.completed}</td><td>${g.pending}</td><td>${(100*g.completed/g.total).toFixed(1)}%</td><td>${g.overdue}</td></tr>`).join('')}
      </table></div></div>`;
    el.innerHTML = `<div class="dash-card"><div class="dash-section-title">Overall</div>${tiles(d.overall)}</div>
      <div class="dash-card"><div class="dash-section-title">Today</div>${tiles(d.today)}</div>` +
      table('By category', ['Category','Sub-category'], 'category', g => [g.a, g.b]) +
      table('By tech lead', ['Tech lead'], 'lead', g => [g.a || '(none)']) +
      table('By technician', ['Tech lead','Technician'], 'tech', g => [g.a || '(none)', g.b || '(unassigned)']);
    animateDashboard(el, first);
  }catch(e){ el.innerHTML = `<div class="empty">Could not load: ${esc(e.message)}</div>`; }
}

/* ---------- people (office only) ---------- */
let people = [];
async function loadPeople(){
  try{
    people = await call('app_users');
    $('people').innerHTML = '<div class="dash-table-wrap"><table class="dash-table"><tr><th>Name</th><th>Role</th><th>Tech lead</th><th>Active</th></tr>' +
      people.map((p,i) => `<tr class="click" data-person="${i}"><td>${esc(p.name)}</td><td>${p.role}</td><td>${esc(p.lead_name)}</td><td>${p.active?'Yes':'No'}</td></tr>`).join('') + '</table></div>';
  }catch(e){ $('people').innerHTML = `<div class="empty">${esc(e.message)}</div>`; }
}
function editPerson(p){
  const leads = names.filter(n => n.role === 'lead').map(n => n.name);
  openModal(`<h2>${p ? esc(p.name) : 'Add person'}</h2>
    ${p ? '' : '<label>Name</label><input type="text" id="u-name">'}
    <label>Role</label><select id="u-role">${['tech','lead','admin'].map(r => `<option ${p&&p.role===r?'selected':''}>${r}</option>`).join('')}</select>
    <label>Tech lead (technicians)</label><select id="u-lead">${opts(leads, p && p.lead_name, 'None')}</select>
    <label>Locations covered (tech leads, separated by commas)</label><textarea id="u-loc" rows="4">${esc(p && p.locations)}</textarea>
    <label>${p ? 'New PIN (leave empty to keep)' : 'PIN (4 to 8 digits)'}</label><input type="text" id="u-pin" inputmode="numeric" maxlength="8">
    <label><input type="checkbox" id="u-active" ${!p || p.active ? 'checked' : ''}> Active</label>
    <div id="modal-actions"><button id="cancel-btn" data-close>Cancel</button><button id="save-btn">Save</button></div><div id="modal-msg"></div>
    ${p && p.name !== me.name ? '<button type="button" class="remove-btn" id="u-remove">Remove this person</button>' : ''}`);
  if ($('u-remove')) $('u-remove').onclick = () => removePerson(p);
  $('save-btn').onclick = async () => {
    try{
      const r = await call('app_save_user', { p_id: p ? p.id : null, p_name: p ? p.name : $('u-name').value, p_role: $('u-role').value,
        p_lead: $('u-lead').value, p_locations: $('u-loc').value, p_pin: $('u-pin').value.trim(), p_active: $('u-active').checked });
      if (r.error) throw new Error(r.error);
      closeModal(); names = await rpc('app_names'); loadPeople();
    }catch(e){ $('modal-msg').textContent = e.message; }
  };
}
async function removePerson(p){
  let count;
  try{ count = await call('app_user_jobs', { p_id: String(p.id) }); }catch(e){ return $('modal-msg').textContent = e.message; }
  const others = names.filter(n => n.name !== p.name && (n.role === 'lead' || (n.role === 'tech' && p.role !== 'lead'))).map(n => n.name);
  openModal(`<h2>Remove ${esc(p.name)}</h2><div class="addr">${count ? `${count} open job(s) are with this person.` : 'No open jobs.'} Completed jobs keep the name.</div>
    ${count || p.role === 'lead' ? `<label>${count ? 'Give the open jobs to' : 'Give technicians and locations to (optional)'}</label><select id="rm-to">${opts(others, '', 'Choose…')}</select>` : ''}
    <div id="modal-actions"><button id="cancel-btn" data-close>Cancel</button><button id="save-btn" class="danger">Remove</button></div><div id="modal-msg"></div>`);
  $('save-btn').onclick = async () => {
    const to = $('rm-to') ? $('rm-to').value : '';
    if (count && !to) return $('modal-msg').textContent = 'Choose who takes over the open jobs.';
    if (!confirm(`Remove ${p.name}?${count ? `\n${count} open job(s) will move to ${to}.` : ''}\nThis cannot be undone.`)) return;
    $('save-btn').disabled = true;
    try{
      let r;
      do{
        r = await call('app_remove_user', { p_id: String(p.id), p_to: to });
        if (r.left) $('modal-msg').textContent = `Moving jobs… ${r.left} left. Keep this open.`;
      } while (r.left);
      closeModal(); names = await rpc('app_names'); loadPeople(); tasks = [];
      toast(r.deactivated ? `${p.name} could not be fully removed, so is now not active` : `${p.name} removed`);
    }catch(e){ $('save-btn').disabled = false; $('modal-msg').textContent = e.message; }
  };
}
async function removeJob(t){
  if (!navigator.onLine) return toast('No connection. Try again when online.');
  if (!confirm(`Remove this job?\n${t.task_code} · ${t.merchant_name || ''}\n\nIt also leaves the input tab. You can restore it from Backup > Deleted jobs.`)) return;
  try{
    await call('app_remove_job', { p_id: String(t.id) });
    closeModal();
    const i = tasks.indexOf(t);
    if (i >= 0){ tasks.splice(i, 1); total--; renderList(); }
    toast('Job removed');
    const box = $('toast'), undo = document.createElement('button');
    undo.textContent = 'Undo'; box.appendChild(undo); box.style.pointerEvents = 'auto';
    clearTimeout(toastWait); toastWait = setTimeout(() => box.classList.remove('show'), 8000);
    undo.onclick = async () => {
      try{ await call('app_unremove_job', { p_id: String(t.id) }); toast('Job is back'); tasks = []; loadTasks(false); }
      catch(e){ toast('Could not undo: ' + e.message); }
    };
  }catch(e){ toast('NOT removed: ' + e.message); }
}
async function removeLocations(){
  const picked = [...locPicked];
  if (!confirm(`Remove ${picked.length} location(s)?\n${picked.slice(0, 5).join(', ')}${picked.length > 5 ? '…' : ''}\n\nThey are taken off every tech lead. Jobs are not changed.`)) return;
  $('loc-del').disabled = true; $('loc-msg').textContent = 'Removing…';
  try{
    const open = await call('app_remove_locations', { p_locations: picked });
    locPicked.clear(); await loadLocations();
    $('loc-msg').textContent = `Removed.` + (open ? ` ${open} still have open jobs, so they stay until those are completed.` : '');
  }catch(e){ $('loc-msg').textContent = 'Not removed: ' + e.message; }
  $('loc-del').disabled = false;
}
function changePin(){
  openModal(`<h2>Change PIN</h2><label>Current PIN</label><input type="password" id="old-pin" inputmode="numeric">
    <label>New PIN (4 to 8 digits)</label><input type="password" id="new-pin" inputmode="numeric" maxlength="8">
    <div id="modal-actions"><button id="cancel-btn" data-close>Cancel</button><button id="save-btn">Save</button></div>
    ${bioReady ? '<button class="ghost" id="bio-add">Set up fingerprint / face on this phone</button>' : ''}<div id="modal-msg"></div>`);
  if (bioReady) bioButton('bio-add');
  $('save-btn').onclick = async () => {
    try{
      const r = await call('app_change_pin', { p_old: $('old-pin').value, p_new: $('new-pin').value });
      if (r.error) throw new Error(r.error);
      removeFrom('tt-passkey', me.name); removeFrom('tt-passkey-no', me.name);   // a new PIN clears fingerprint logins
      closeModal(); offerBio();
    }catch(e){ $('modal-msg').textContent = e.message; }
  };
}

/* ---------- locations (office only) ---------- */
let locData = null, locFilter = 'No tech lead', locMode = 'lead', locMove = true, locBusy = false;
const locPicked = new Set();
const LOC_FILTERS = {
  'No tech lead': l => !l.leads.length,
  'Jobs with another lead': l => l.leads.length === 1 && Object.keys(l.job_leads).some(n => n !== l.leads[0]),
  'Under two leads': l => l.leads.length > 1,
  'All': () => true
};
/* "X-WESTERN" -> "X" and "X 06" -> "X": removes one ending, or returns '' if there is none */
const shorter = n => { const s = n.replace(/(\s*-[^-]*|\s+\d+)$/, '').trim(); return s === n ? '' : s; };
/* drop endings one at a time until a location with a lead is found */
function cityMatch(l){
  if (l.leads.length || /[,;\/]/.test(l.name)) return null;
  let n = l.name.toLowerCase();
  while ((n = shorter(n))){
    const c = locData.locations.find(x => x.name.toLowerCase() === n && x.leads.length);
    if (c) return c.leads.length === 1 ? { city: c.name, lead: c.leads[0] } : null;
  }
  return null;
}
// skip locations where an open job already has a different lead: those need a person to decide
const cityList = () => locData.locations.map(l => ({ l, m: cityMatch(l) }))
  .filter(x => x.m && Object.keys(x.l.job_leads).every(n => !n || n === x.m.lead));
async function assignByCity(){
  const found = cityList();
  const lines = found.slice(0, 15).map(x => `${x.l.name} → ${x.m.lead}`).join('\n');
  if (!confirm(`Assign ${found.length} location(s) by city name and move their open jobs?\n\n${lines}${found.length > 15 ? '\n…and ' + (found.length - 15) + ' more' : ''}`)) return;
  $('loc-city').disabled = true; $('loc-msg').textContent = 'Saving…';
  let done = 0, moved = 0, msg;
  try{
    for (const lead of new Set(found.map(x => x.m.lead))){
      const list = found.filter(x => x.m.lead === lead).map(x => x.l.name);
      for (let i = 0; i < list.length; i += 10){          // small batches stay inside the server time limit
        const part = list.slice(i, i + 10);
        const r = await call('app_set_locations', { p_locations: part, p_lead: lead, p_move: true });
        done += part.length; moved += r.moved;
        $('loc-msg').textContent = `Saving… ${done} of ${found.length}. Keep this page open.`;
      }
    }
    msg = `Saved. ${done} location(s) assigned, ${moved} open job(s) moved.`;
  }catch(e){ msg = `Stopped after ${done} location(s): ${e.message}`; }
  locPicked.clear(); await loadLocations();
  $('loc-msg').textContent = msg; $('loc-city').disabled = false;
}
async function loadLocations(){
  try{
    locData = await call('app_locations');
    const lead = $('loc-lead').value;
    $('loc-lead').innerHTML = '<option value="">Choose tech lead…</option>' +
      names.filter(n => n.role === 'lead').map(n => `<option value="${esc(n.name)}">${esc(n.name)}</option>`).join('') +
      '<option value="__none">No tech lead (remove from lists)</option>';
    $('loc-lead').value = lead;
    renderLocations();
  }catch(e){ $('loc-count').textContent = 'Could not load: ' + e.message; }
}
/* one card per tech lead: × removes, Add takes one name or several separated by commas */
function renderByLead(){
  const q = $('loc-search').value.trim().toLowerCase();
  const leads = names.filter(n => n.role === 'lead').map(n => n.name);
  const cards = leads.map(lead => {
    let mine = locData.locations.filter(l => l.leads.includes(lead));
    const byName = lead.toLowerCase().includes(q);
    if (q && !byName) mine = mine.filter(l => l.name.toLowerCase().includes(q));
    if (q && !byName && !mine.length) return '';
    return `<div class="lead-card"><h3><span>${esc(lead)}</span><small>${mine.length} location${mine.length===1?'':'s'}</small></h3>
      <div class="chips">${mine.map(l => `<span class="chip">${esc(l.name)}<button type="button" data-unloc="${esc(l.name)}" data-lead="${esc(lead)}" aria-label="Remove ${esc(l.name)}">×</button></span>`).join('') || '<span class="count-line">No locations yet.</span>'}</div>
      <div class="add-row"><input type="text" list="loc-names" data-newloc="${esc(lead)}" placeholder="Add location…" autocomplete="off">
        <button type="button" data-addloc="${esc(lead)}">Add</button></div><div class="hint" aria-live="polite"></div></div>`;
  }).join('');
  $('loc-list').innerHTML = `<button type="button" class="ghost swap-open" data-swap>⇄ Swap or move locations</button><label class="move-line"><input type="checkbox" id="lead-move" ${locMove?'checked':''}> When adding, also move that location's open jobs</label>
    <datalist id="loc-names">${locData.locations.map(l => `<option value="${esc(l.name)}">`).join('')}</datalist>` + (cards || '<div class="empty">Nothing found.</div>');
}
const findLoc = n => locData.locations.find(l => l.name.toLowerCase() === n.toLowerCase());
async function changeLocations(list, lead, move, done){
  locBusy = true; $('loc-msg').textContent = ''; toast('Saving…');
  try{
    const r = await call('app_set_locations', { p_locations: list, p_lead: lead, p_move: move });
    await loadLocations();
    toast('✓ ' + done + (r.moved ? ` · ${r.moved} job(s) moved` : ''));
    return true;
  }catch(e){ toast('NOT saved: ' + e.message); $('loc-msg').textContent = 'Not saved: ' + e.message; return false; }
  finally{ locBusy = false; }
}
const splitNames = v => [...new Set(v.split(/[,;\/]+/).map(x => x.trim()).filter(Boolean))];
/* under the box, while typing: who already has this location */
function locHint(input){
  const card = input.closest('.lead-card'), lead = input.dataset.newloc;
  card.querySelectorAll('.chip.same').forEach(c => c.classList.remove('same'));
  card.querySelector('.hint').innerHTML = splitNames(input.value).map(n => {
    const l = findLoc(n);
    if (!l || !l.leads.length) return '';
    if (!l.leads.includes(lead)) return `<div class="other">${esc(l.name)} is already under ${esc(l.leads.join(' and '))}. Adding moves it here.</div>`;
    card.querySelectorAll('[data-unloc]').forEach(b => { if (b.dataset.unloc === l.name) b.parentElement.classList.add('same'); });
    return `<div class="have">✓ ${esc(l.name)} is already added to ${esc(lead)}.</div>`;
  }).join('');
}
async function addLocations(lead){
  if (locBusy || !locData) return;
  const box = () => [...document.querySelectorAll('[data-newloc]')].find(x => x.dataset.newloc === lead);
  const typed = [...new Set(splitNames(box().value).map(x => (findLoc(x) || { name: x }).name))];   // keep the spelling already in use
  const has = n => ((findLoc(n) || {}).leads || []).includes(lead);
  const list = typed.filter(n => !has(n)), already = typed.filter(has);
  if (!list.length){ toast(already.length ? `${lead} already has ${already.join(', ')}` : 'Type a location first'); return; }
  const taken = list.map(findLoc).filter(l => l && l.leads.length);
  const jobs = locMove ? list.map(findLoc).filter(Boolean)
    .reduce((n,l) => n + Object.entries(l.job_leads).filter(([k]) => k !== lead).reduce((a,[,c]) => a + c, 0), 0) : 0;
  if ((taken.length || jobs) && !confirm(`Add ${list.join(', ')} to ${lead}?` +
      taken.map(l => `\n${l.name} will be taken from ${l.leads.join(' and ')}.`).join('') +
      (jobs ? `\n${jobs} open job(s) will move too.` : ''))) return;
  const done = 'Added ' + list.join(', ') + (already.length ? ` · already had ${already.join(', ')}` : '');
  if (await changeLocations(list, lead, locMove, done)) box()?.focus();   // ready for the next one
}
async function removeLocation(name, lead){
  if (locBusy) return;
  const others = findLoc(name).leads.filter(n => n !== lead);
  if (!confirm(`Remove ${name} from ${lead}?\nJobs already assigned stay as they are.`)) return;
  await changeLocations([name], others[0] || '', false, 'Removed');
}

/* two leads side by side: ticked locations change places; ticks on one side only = a move */
function openSwap(){
  const leads = names.filter(n => n.role === 'lead').map(n => n.name);
  if (leads.length < 2){ toast('You need two tech leads to swap'); return; }
  const side = i => `<label>${i ? 'Second' : 'First'} tech lead</label><select id="sw-lead${i}">${leads.map((n,k) => `<option ${k===i?'selected':''}>${esc(n)}</option>`).join('')}</select>
    <input type="text" class="sw-find" id="sw-find${i}" placeholder="Search location…" autocomplete="off">
    <div class="picks" id="sw-list${i}"></div>`;
  openModal(`<h2>Swap or move locations</h2><div class="addr">Tick on both sides to swap. Tick on one side to move to the other lead.</div>
    ${side(0)}${side(1)}
    <label class="move-line"><input type="checkbox" id="sw-move" checked> Also move their open jobs</label>
    <div id="modal-actions"><button id="cancel-btn" data-close>Cancel</button><button id="save-btn" disabled>Choose locations</button></div><div id="modal-msg"></div>`);
  const lead = i => $('sw-lead' + i).value;
  const ticked = i => [...$('sw-list' + i).querySelectorAll('input[data-sw]:checked')].map(x => x.dataset.sw);
  const label = () => {
    const a = ticked(0).length, b = ticked(1).length;
    $('save-btn').disabled = !(a || b) || lead(0) === lead(1);
    $('save-btn').textContent = lead(0) === lead(1) ? 'Choose two different leads' : a && b ? `Swap ${a} ⇄ ${b}` : a || b ? `Move ${a || b}` : 'Choose locations';
  };
  const fill = i => {
    const mine = locData.locations.filter(l => l.leads.includes(lead(i)));
    $('sw-list' + i).innerHTML = mine.length ? `<label class="pick all"><input type="checkbox" data-all> <span>Select all (${mine.length})</span></label><div class="count-line none" hidden>No match.</div>` +
      mine.map(l => `<label class="pick"><input type="checkbox" data-sw="${esc(l.name)}"> ${esc(l.name)} <small>${l.open} open</small></label>`).join('')
      : '<div class="count-line">No locations.</div>';
  };
  /* search hides rows but keeps their ticks; "Select all" covers only what is shown */
  const shown = i => [...$('sw-list' + i).querySelectorAll('[data-sw]')].filter(x => !x.parentElement.hidden);
  const find = i => {
    const q = $('sw-find' + i).value.trim().toLowerCase(), list = $('sw-list' + i);
    const boxes = [...list.querySelectorAll('[data-sw]')];
    if (!boxes.length) return;
    boxes.forEach(x => x.parentElement.hidden = !x.dataset.sw.toLowerCase().includes(q));
    const vis = shown(i), all = list.querySelector('[data-all]'), n = ticked(i).length;
    all.parentElement.hidden = !vis.length; list.querySelector('.none').hidden = !!vis.length;
    all.checked = !!vis.length && vis.every(x => x.checked);
    all.nextElementSibling.textContent = `Select all ${q ? 'found ' : ''}(${vis.length})` + (n ? ` · ${n} ticked` : '');
  };
  [0,1].forEach(i => {
    fill(i);
    $('sw-lead' + i).onchange = () => { $('sw-find' + i).value = ''; fill(i); label(); };
    $('sw-find' + i).oninput = () => find(i);
    $('sw-list' + i).onchange = e => {
      if (e.target.dataset.all !== undefined) shown(i).forEach(x => x.checked = e.target.checked);
      find(i); label();
    };
  });
  $('save-btn').onclick = () => swapLocations(lead(0), ticked(0), lead(1), ticked(1), $('sw-move').checked);
}
async function swapLocations(a, fromA, b, fromB, move){
  if (locBusy) return;
  const lines = [fromA.length && `${a} → ${b}: ${fromA.join(', ')}`, fromB.length && `${b} → ${a}: ${fromB.join(', ')}`].filter(Boolean);
  if (!confirm(lines.join('\n\n') + (move ? '\n\nTheir open jobs move too.' : '\n\nJobs stay with their current lead.'))) return;
  locBusy = true; $('save-btn').disabled = true; $('cancel-btn').disabled = true;
  let done = 0, moved = 0, msg;
  const all = fromA.length + fromB.length;
  try{
    for (const [list, to] of [[fromA, b], [fromB, a]]){
      for (let i = 0; i < list.length; i += 10){           // small batches stay inside the server time limit
        const part = list.slice(i, i + 10);
        const r = await call('app_set_locations', { p_locations: part, p_lead: to, p_move: move });
        done += part.length; moved += r.moved;
        if (me) $('modal-msg').textContent = `Saving… ${done} of ${all}. Keep this page open.`;
      }
    }
    msg = `✓ ${fromA.length && fromB.length ? 'Swapped' : 'Moved'}` + (moved ? ` · ${moved} job(s) moved` : '');
  }catch(e){ msg = `Stopped after ${done} of ${all} location(s): ${e.message}`; }
  locBusy = false;
  if (!me) return;
  closeModal(); await loadLocations(); toast(msg); $('loc-msg').textContent = msg;
}

function renderLocations(){
  if (!locData) return;
  $('loc-mode').innerHTML = [['lead','By tech lead'],['all','All locations']].map(([k,l]) => `<button data-locmode="${k}" class="${k===locMode?'active':''}">${l}</button>`).join('');
  const byLead = locMode === 'lead';
  ['loc-filters','loc-add'].forEach(x => $(x).hidden = byLead);
  if (byLead){
    $('loc-bar').hidden = $('loc-city').hidden = true;
    $('loc-count').textContent = locData.no_location ? `${locData.no_location} open job(s) have a blank location. Fill those in on the Sheet.` : '';
    return renderByLead();
  }
  const all = locData.locations, q = $('loc-search').value.trim().toLowerCase();
  $('loc-filters').innerHTML = Object.keys(LOC_FILTERS).map(f =>
    `<button data-locfilter="${f}" class="${f===locFilter && !q?'active':''}">${f} (${all.filter(LOC_FILTERS[f]).length})</button>`).join('');
  const shown = all.filter(q ? l => (l.name + ' ' + l.leads.join(' ')).toLowerCase().includes(q) : LOC_FILTERS[locFilter]);
  $('loc-count').textContent = locData.no_location
    ? `${locData.no_location} open job(s) have a blank location. Fill those in on the Sheet.` : '';
  const n = cityList().length;
  $('loc-city').hidden = !n;
  $('loc-city').textContent = `Assign ${n} location${n===1?'':'s'} by city name`;
  $('loc-list').innerHTML = shown.map(l => {
    const m = cityMatch(l);
    const others = Object.entries(l.job_leads).filter(([n]) => !l.leads.includes(n)).map(([n,c]) => `${c} with ${n || 'no lead'}`);
    return `<label class="loc-row"><input type="checkbox" data-loc="${esc(l.name)}" ${locPicked.has(l.name)?'checked':''}>
      <div><div class="name">${esc(l.name)}</div>
      <div class="sub">${l.leads.length ? esc(l.leads.join(' and ')) : '<span class="warn">No tech lead</span>'} · ${l.open} open job${l.open===1?'':'s'}</div>
      ${others.length ? `<div class="sub warn">${esc(others.join(', '))}</div>` : ''}
      ${m ? `<div class="sub">City match: ${esc(m.city)} → ${esc(m.lead)}</div>` : ''}</div></label>`;
  }).join('') || '<div class="empty">Nothing here.</div>';
  $('loc-bar').hidden = !locPicked.size;
  $('loc-save').textContent = `Assign ${locPicked.size} location${locPicked.size===1?'':'s'}`;
  $('loc-del').textContent = `Remove ${locPicked.size} location${locPicked.size===1?'':'s'}`;
}
async function saveLocations(){
  const choice = $('loc-lead').value;
  if (!choice){ $('loc-msg').textContent = 'Choose a tech lead first.'; return; }
  const lead = choice === '__none' ? '' : choice, move = !!lead && $('loc-move').checked;
  const picked = [...locPicked];
  const jobs = locData.locations.filter(l => locPicked.has(l.name))
    .reduce((n,l) => n + Object.entries(l.job_leads).filter(([k]) => k !== lead).reduce((a,[,c]) => a + c, 0), 0);
  if (!confirm(`${lead ? 'Assign' : 'Remove the lead from'} ${picked.length} location(s)${lead ? ' to ' + lead : ''}?` +
      (move && jobs ? `\n${jobs} open job(s) will move too.` : ''))) return;
  $('loc-save').disabled = true; $('loc-msg').textContent = 'Saving…';
  try{
    const r = await call('app_set_locations', { p_locations: picked, p_lead: lead, p_move: move });
    locPicked.clear();
    await loadLocations();
    $('loc-msg').textContent = `Saved. ${r.moved} open job(s) moved.` +
      (lead && r.skipped.length ? ` Not added to the lead's list (name has , ; or /): ${r.skipped.join(' | ')}. Fix the spelling on the Sheet.` : '');
  }catch(e){ $('loc-msg').textContent = 'Not saved: ' + e.message; }
  $('loc-save').disabled = false;
}
$('loc-search').oninput = renderLocations;
$('loc-city').onclick = assignByCity;
$('loc-save').onclick = saveLocations;
$('loc-del').onclick = removeLocations;
$('loc-list').oninput = e => { if (e.target.dataset.newloc) locHint(e.target); };
$('loc-list').onkeydown = e => { if (e.key === 'Enter' && e.target.dataset.newloc) addLocations(e.target.dataset.newloc); };
$('loc-list').onchange = e => {
  if (e.target.id === 'lead-move'){ locMove = e.target.checked; return; }
  const n = e.target.dataset.loc;
  if (n === undefined) return;
  e.target.checked ? locPicked.add(n) : locPicked.delete(n);
  renderLocations();
};
$('loc-add').onclick = () => {
  const n = (prompt('Location name, spelled as it is on the Sheet') || '').trim();
  if (!n || !locData) return;
  if (/[,;\/]/.test(n)){ $('loc-msg').textContent = 'A location name cannot contain , ; or /'; return; }
  let l = locData.locations.find(x => x.name.toLowerCase() === n.toLowerCase());
  if (!l){ l = { name: n, leads: [], open: 0, job_leads: {} }; locData.locations.push(l); }
  locPicked.add(l.name); $('loc-search').value = l.name; renderLocations();
};

/* ---------- backup, delete by month, restore (office only) ---------- */
let bkBusy = false;
const monthName = m => m === '0000-00' ? 'No date' : new Date(m + '-01T00:00:00').toLocaleDateString('en-GB', { month:'long', year:'numeric' });
async function loadBackup(){
  if (bkBusy) return;
  storageStatus(true);
  try{
    const d = await call('app_archive_summary');
    if (bkTab) d.live = await call('app_cat_summary', { p_tab: bkTab, p_open: bkOpen });
    else if (bkOpen) d.live = await call('app_all_summary');
    const table = (title, hint, list, archived) => `<div class="dash-card"><div class="dash-section-title">${title}</div><div class="dash-hint">${hint}</div>
      ${list.length ? `<div class="dash-table-wrap"><table class="dash-table"><tr><th>Month</th><th>Jobs</th><th></th></tr>${list.map(x =>
        `<tr><td>${monthName(x.month)}</td><td>${x.n}</td><td style="text-align:right">
          <button data-bk="download" data-month="${x.month}" data-arch="${archived?1:''}">Download</button>
          ${archived ? `<button data-bk="restore" data-month="${x.month}" data-n="${x.n}">Restore</button>`
            : `<button class="danger" data-bk="delete" data-month="${x.month}" data-n="${x.n}" data-open="${x.open || 0}" data-now="${x.month >= d.this_month ? (x.month > d.this_month ? 'future' : 'current') : ''}">Delete</button>`}
        </td></tr>`).join('')}</table></div>` : `<div class="empty" style="padding:14px">${archived ? 'Nothing deleted yet. A Restore button appears here after you delete a month.' : 'No jobs.'}</div>`}</div>`;
    $('bk-body').innerHTML =
      `<label class="bk-cat">Category <select id="bk-cat"><option value="">All categories</option>${TABS.map(([v, l]) => `<option value="${v}" ${v === bkTab ? 'selected' : ''}>${l}</option>`).join('')}</select></label>` +
      `<label class="bk-open"><input type="checkbox" id="bk-open" ${bkOpen ? 'checked' : ''}> Also delete jobs that are not completed</label>` +
      table((bkOpen ? 'All jobs by month' : 'Finished jobs by month') + (bkTab ? ' · ' + tabName(bkTab) : ''), (bkOpen ? 'Open jobs are counted in the month they were assigned. ' : '') + 'Delete removes a month from the app and its rows from the input tabs. A file is downloaded first, and you can restore it below.', d.live, false) +
      table('Deleted jobs', 'All categories together. Restore puts a whole month back into the app and the input tabs.', d.archived, true);
    const box = $('bk-open');
    box.onchange = () => { bkOpen = box.checked; loadBackup(); };
    $('bk-cat').onchange = () => { bkTab = $('bk-cat').value; loadBackup(); };
  }catch(e){ $('bk-msg').textContent = 'Could not load: ' + e.message; }
}
/* readable columns first in backup files: TID, Sale Code, BR Code, then the merchant */
function idColumns(j){
  const ref = String(j.ref_no || '').replace(/\s*\[Manual\].*$/i, '');
  const sa = j.sub_category === 'Service Agreement';
  const br = j.category === 'Non-POS' && j.sub_category === 'Breakdown';
  return Object.assign({ 'TID': j.category === 'POS' ? ref : '',
    'Sale Code': sa ? String(j.task_code || '').replace(/^SA-/, '') : '',
    'BR Code': br ? ref : '', merchant_name: j.merchant_name }, j);
}
let bkOpen = false;   // never remembered: it has to be ticked on purpose each time
let bkTab = '';       // '' = all categories
const tabName = v => (TABS.find(x => x[0] === v) || [v, v])[1];
async function downloadMonth(month, archived, withOpen, cat){
  const rows = [];
  for (let offset = 0; ; offset += 1000){
    const page = cat ? await call('app_cat_rows', { p_month: month, p_tab: cat, p_open: !!withOpen, p_offset: offset })
      : withOpen ? await call('app_all_rows', { p_month: month, p_offset: offset })
      : await call('app_archive_rows', { p_month: month, p_archived: archived, p_offset: offset });
    rows.push(...page);
    $('bk-msg').textContent = `Preparing file… ${rows.length} jobs`;
    if (page.length < 1000) break;
  }
  if (!rows.length) throw new Error('No jobs found for this month');
  const list = rows.map(idColumns), head = Object.keys(list[0]);
  const cell = v => { let t = v == null ? '' : String(v); if (/^[=+@-]/.test(t)) t = "'" + t; return '"' + t.replace(/"/g,'""') + '"'; };
  const csv = [head].concat(list.map(r => head.map(h => r[h]))).map(r => r.map(cell).join(',')).join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(['\uFEFF' + csv], { type:'text/csv' }));
  a.download = `jobs-${month}${cat ? '-' + tabName(cat).replace(/ /g, '-') : ''}${archived ? '-deleted' : ''}.csv`;
  document.body.appendChild(a); a.click(); a.remove();
  return rows.length;
}
async function backupAction(b){
  if (bkBusy) return;
  const { bk: action, month, n } = b.dataset;
  const cat = b.dataset.arch || action === 'restore' ? '' : bkTab;
  const label = monthName(month) + (cat ? ' (' + tabName(cat) + ' only)' : '');
  const withOpen = bkOpen && !b.dataset.arch, open = Number(b.dataset.open || 0);
  if (action === 'delete' && !confirm(`Delete ${n} ${withOpen ? '' : 'finished '}jobs of ${label}?\n\nA file is downloaded first. Their input tab rows are removed too. You can restore them later.`)) return;
  if (action === 'delete' && b.dataset.now && !confirm(b.dataset.now === 'future'
    ? `${label} is in the future, so these jobs have a wrong date.\n\nDelete them anyway?`
    : `${label} is still running.\n\nAre you sure you want to delete this month?`)) return;
  if (action === 'delete' && withOpen && open && !confirm(`${open} of these jobs are NOT completed. Technicians will no longer see them.\n\nDelete them too?`)) return;
  if (action === 'restore' && !confirm(`Restore ${n} jobs of ${label}?`)) return;
  bkBusy = true; let done = 0, msg;
  document.querySelectorAll('#bk-body button').forEach(x => x.disabled = true);
  try{
    if (action === 'download'){
      msg = `Downloaded ${await downloadMonth(month, !!b.dataset.arch, withOpen, cat)} jobs.`;
    } else if (action === 'delete'){
      await downloadMonth(month, false, withOpen, cat);
      const step = () => cat ? call('app_cat_archive', { p_month: month, p_tab: cat, p_open: withOpen })
        : call(withOpen ? 'app_archive_month_all' : 'app_archive_month', { p_month: month });
      for (let r; (r = await step()) > 0; ){
        done += r; $('bk-msg').textContent = `Deleting… ${done}. Keep this page open.`;
      }
      msg = `Deleted ${done} jobs of ${label}. The input tabs update within about 5 minutes.`;
    } else {
      let skip = 0, r;
      do{
        r = await call('app_restore_month', { p_month: month, p_skip: skip });
        done += r.restored; skip += r.clashed; $('bk-msg').textContent = `Restoring… ${done}. Keep this page open.`;
      } while (r.restored + r.clashed > 0);
      msg = `Restored ${done} jobs of ${label}. The input tabs update within about 5 minutes.` + (skip ? ` ${skip} were not restored because a newer job uses the same number.` : '');
    }
  }catch(e){ msg = `Stopped${done ? ' after ' + done + ' jobs' : ''}: ${e.message}`; }
  bkBusy = false; await loadBackup(); $('bk-msg').textContent = msg;
}

/* ---------- activity log (office only) ---------- */
const LOG_TYPES = [['','All'],['Assignments','Assignments'],['Completed','Completed'],['Status','Status changes'],['Comments','Comments'],['Other','Added, deleted, people']];
let logRows = [], logType = '', logSeq = 0;
const colomboDay = () => new Date().toLocaleDateString('en-CA', { timeZone:'Asia/Colombo' });
const logTime = s => new Date(s).toLocaleString('en-GB', { timeZone:'Asia/Colombo', day:'2-digit', month:'short', year:'numeric', hour:'2-digit', minute:'2-digit' });
function logText(x){
  const o = esc(x.old_value || '—'), n = esc(x.new_value || '—');
  if (x.action === 'Comment') return `commented: <span class="note">${n}</span>`;
  if (x.action === 'Assigned') return `assigned to <b>${n}</b>`;
  if (x.action === 'Reassigned') return `reassigned: ${o} → <b>${n}</b>`;
  if (x.action === 'Unassigned') return `unassigned ${o}`;
  if (x.action === 'Tech lead') return `changed tech lead: ${o} → <b>${n}</b>`;
  if (x.action === 'Completed') return `<b>completed</b> (was ${o})`;
  if (x.action === 'Status' || x.action === 'Reopened') return `${x.action === 'Reopened' ? 'reopened' : 'moved'}: ${o} → <b>${n}</b>`;
  if (x.action === 'Added') return `added the job${x.new_value ? ' (' + n + ')' : ''}`;
  if (x.action === 'Deleted') return 'deleted the job';
  if (x.action === 'Restored') return 'restored the job';
  if (x.action === 'Removed') return 'removed the job (row gone from the Sheet)';
  if (x.action === 'Returned') return 'put the job back';
  if (x.action === 'Person added') return `added ${esc(x.title)} (${n})`;
  if (x.action === 'PIN changed') return `changed the PIN of ${esc(x.title)}`;
  return `changed ${esc(x.title)}: ${o} → <b>${n}</b>`;
}
const logCard = (x, showJob) => `<div class="log-row"><div class="when">${logTime(x.at)}</div>
  <div><b>${esc(x.actor)}</b> ${logText(x)}</div>
  ${showJob && x.job_id ? `<div class="job">${esc(x.task_code)} · ${esc(x.title)}</div>` : ''}</div>`;
const logArgs = offset => ({ p_from: $('log-from').value || null, p_to: $('log-to').value || null,
  p_who: $('log-who').value, p_type: logType, p_search: $('log-search').value.trim(), p_offset: offset });
async function loadLog(append){
  const mine = ++logSeq;
  $('log-types').innerHTML = LOG_TYPES.map(([k,l]) => `<button data-logtype="${k}" class="${k===logType?'active':''}">${l}</button>`).join('');
  try{
    const d = await call('app_log', logArgs(append ? logRows.length : 0));
    if (mine !== logSeq) return;
    logRows = append ? logRows.concat(d.rows) : d.rows;
    const who = $('log-who').value;
    $('log-who').innerHTML = '<option value="">Everyone</option>' + [...new Set(names.map(n => n.name).concat(d.people))].sort((a,b) => a.localeCompare(b)).map(n => `<option>${esc(n)}</option>`).join('');
    $('log-who').value = who;
    $('log-summary').innerHTML = d.summary.length ? `<div class="dash-table-wrap"><table class="dash-table"><tr><th>Who</th><th>Assigned</th><th>Completed</th><th>Moved</th><th>Comments</th></tr>${d.summary.map(s =>
      `<tr><td>${esc(s.actor)}</td><td>${s.assigned}</td><td>${s.completed}</td><td>${s.moved}</td><td>${s.comments}</td></tr>`).join('')}</table></div>` : '';
    $('log-count').textContent = `Showing ${logRows.length} of ${d.total}`;
    $('log-list').innerHTML = logRows.map(x => logCard(x, true)).join('') || '<div class="empty">No activity here.</div>';
    $('log-more').hidden = logRows.length >= d.total;
  }catch(e){ if (me && mine === logSeq) $('log-count').textContent = 'Could not load: ' + e.message; }
}
$('log-from').onchange = $('log-to').onchange = $('log-who').onchange = () => loadLog(false);
$('log-more').onclick = () => loadLog(true);
let logWait;
$('log-search').oninput = () => { clearTimeout(logWait); logWait = setTimeout(() => loadLog(false), 350); };

/* ---------- display: theme and text size, remembered on this phone ---------- */
function openLook(){
  const look = applyLook();
  const group = (key, current, list) => `<div class="status-options">${list.map(([v, l]) =>
    `<button type="button" data-look="${key}" data-value="${v}" class="${v === current ? 'selected' : ''}">${l}</button>`).join('')}</div>`;
  openModal(`<h2>Display</h2><label>Theme</label>${group('theme', look.theme || 'auto', [['auto','Auto'],['light','☀ Light'],['dark','☾ Dark'],['sun','Sunlight']])}
    <div class="addr" style="margin:8px 0 0">Auto follows your phone. Sunlight is high contrast for outdoors.</div>
    <label>Text size</label>${group('text', look.text || 'normal', [['normal','Normal'],['large','Large']])}
    <div id="modal-actions"><button id="save-btn" data-close>Done</button></div>`);
  $('modal').querySelectorAll('[data-look]').forEach(b => b.onclick = () => {
    const next = Object.assign(applyLook(), { [b.dataset.look]: b.dataset.value });
    remember('tt-look', next); applyLook();
    $('modal').querySelectorAll(`[data-look="${b.dataset.look}"]`).forEach(x => x.classList.toggle('selected', x === b));
  });
}
$('look-btn').onclick = $('login-look').onclick = openLook;

/* ---------- date picker: a button and our own calendar instead of the browser's date box ---------- */
const CAL_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4"/></svg>';
const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
function datePicker(input, title){
  const real = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
  const btn = document.createElement('button');
  btn.type = 'button'; btn.id = input.id + '-btn';
  const paint = () => {
    const v = real.get.call(input);
    btn.className = 'date-btn' + (v ? '' : ' none');
    btn.innerHTML = CAL_ICON + (v ? new Date(v + 'T00:00:00').toLocaleDateString('en-GB', { day:'numeric', month:'short', year:'numeric' }) : 'Any date');
  };
  // the rest of the app still reads and writes input.value
  Object.defineProperty(input, 'value', { get(){ return real.get.call(this); }, set(v){ real.set.call(this, v); paint(); } });
  input.hidden = true; input.after(btn); paint();
  btn.onclick = () => openCalendar(input, title);
}
function openCalendar(input, title){
  const today = colomboDay();
  let month = new Date((input.value || today).slice(0, 7) + '-01T00:00:00');
  const pick = v => { input.value = v; closeModal(); input.dispatchEvent(new Event('change')); };
  const draw = () => {
    const y = month.getFullYear(), m = month.getMonth(), blank = (new Date(y, m, 1).getDay() + 6) % 7, days = new Date(y, m + 1, 0).getDate();
    let cells = ['Mo','Tu','We','Th','Fr','Sa','Su'].map(d => `<span>${d}</span>`).join('') + '<span></span>'.repeat(blank);
    for (let d = 1; d <= days; d++){
      const v = iso(new Date(y, m, d));
      cells += `<button type="button" data-day="${v}" class="${v === today ? 'today ' : ''}${v === input.value ? 'on' : ''}">${d}</button>`;
    }
    openModal(`<h2>${title}</h2><div class="cal-head"><button type="button" data-step="-1" aria-label="Previous month">‹</button>
      <b>${month.toLocaleDateString('en-GB', { month:'long', year:'numeric' })}</b><button type="button" data-step="1" aria-label="Next month">›</button></div>
      <div class="cal">${cells}</div>
      <div class="cal-quick"><button type="button" data-q="0">Today</button><button type="button" data-q="1">Yesterday</button><button type="button" data-q="clear">Clear</button></div>`);
    $('modal').querySelectorAll('[data-step]').forEach(b => b.onclick = () => { month = new Date(y, m + Number(b.dataset.step), 1); draw(); });
    $('modal').querySelectorAll('[data-day]').forEach(b => b.onclick = () => pick(b.dataset.day));
    $('modal').querySelectorAll('[data-q]').forEach(b => b.onclick = () => {
      if (b.dataset.q === 'clear') return pick('');
      const d = new Date(today + 'T00:00:00'); d.setDate(d.getDate() - Number(b.dataset.q)); pick(iso(d));
    });
  };
  draw();
}
datePicker($('date-pick'), 'Show jobs of a date');
datePicker($('log-from'), 'From date');
datePicker($('log-to'), 'To date');

/* ---------- phone Back button: step back inside the app instead of closing it ---------- */
/* one spare history entry, added on a touch (browsers ignore entries added without one) */
const guard = () => { if (me && !(history.state && history.state.guard)) history.pushState({ guard:true }, ''); };
document.addEventListener('click', guard, true);
function stepBack(){
  if ($('modal-bg').style.display === 'flex'){ if (!locBusy) closeModal(); return true; }
  if (view !== 'jobs'){ show('jobs'); return true; }
  if (query || dateSel || filter !== 'Open'){
    query = ''; $('search').value = ''; filter = 'Open'; tasks = []; setDate(''); return true;
  }
  if (window.scrollY > 200){ window.scrollTo({ top:0, behavior:'smooth' }); return true; }
  return false;
}
window.addEventListener('popstate', () => {
  if (!me) return;
  if (stepBack()) guard(); else toast('Press back again to exit');
});

/* ---------- events ---------- */
$('login-btn').onclick = login;
$('bio-btn').onclick = bioLogin;
$('login-name').onchange = () => { showError(''); loginLayout(); prepareBio(); };
$('use-pin').onclick = () => { $('pin-box').hidden = false; $('use-pin').hidden = true; $('login-pin').focus(); };
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') prepareBio(); });
$('login-pin').onkeydown = e => { if (e.key === 'Enter') login(); };
$('logout-btn').onclick = () => {
  if (mine().length && !confirm('Some updates are not sent yet. They stay on this phone and are sent when you log in again. You need signal to log in. Log out?')) return;
  call('app_logout').catch(()=>{}); signOut();
};
$('pin-btn').onclick = changePin;
$('add-person').onclick = () => editPerson(null);
$('rules-btn').onclick = openRules;
$('leave-btn').onclick = openLeave;
$('more').onclick = () => loadTasks(true);
let debounce;
$('search').oninput = () => { clearTimeout(debounce); debounce = setTimeout(() => { query = $('search').value.trim(); tasks = []; loadTasks(false); }, 350); };
document.addEventListener('click', e => {
  const q = s => e.target.closest(s);
  let el;
  if (q('[data-review]')) return review();
  if ((el = q('[data-retry]'))){ const i = mine().find(x => x.qid === el.dataset.retry); if (i){ delete i.problem; i.force = i.late = true; putItem(i); } closeModal(); return flush(); }
  if ((el = q('[data-discard]'))){ dropItem(el.dataset.discard); netBar(); review(); return loadTasks(false); }
  if ((el = q('[data-view]'))) return show(el.dataset.view);
  if ((el = q('[data-bk]'))) return backupAction(el);
  if ((el = q('[data-logtype]'))){ logType = el.dataset.logtype; return loadLog(false); }
  if ((el = q('[data-locmode]'))){ locMode = el.dataset.locmode; locPicked.clear(); $('loc-search').value = ''; $('loc-msg').textContent = ''; return renderLocations(); }
  if (q('[data-swap]')) return openSwap();
  if ((el = q('[data-unloc]'))) return removeLocation(el.dataset.unloc, el.dataset.lead);
  if ((el = q('[data-addloc]'))) return addLocations(el.dataset.addloc);
  if ((el = q('[data-locfilter]'))){ locFilter = el.dataset.locfilter; $('loc-search').value = ''; return renderLocations(); }
  if ((el = q('[data-tab]'))){ tab = el.dataset.tab; filter = 'Open'; tasks = []; return loadTasks(false); }
  if ((el = q('[data-filter]'))){ filter = el.dataset.filter; tasks = []; return loadTasks(false); }
  if ((el = q('[data-copy]'))){ navigator.clipboard.writeText(el.dataset.copy).then(() => el.textContent = 'Copied').catch(()=>{}); return; }
  if ((el = q('[data-done]'))) return quickDone(el);
  if ((el = q('[data-urgent]'))) return toggleUrgent(el);
  if ((el = q('[data-person]'))) return editPerson(people[el.dataset.person]);
  if (q('[data-close]') || (e.target.id === 'modal-bg' && pressedOutside && !locBusy)) return closeModal();
  if ((el = q('.task-card'))) openTask(tasks[el.dataset.i]);
});
/* ---------- date filter (techs and admins) ---------- */
function setDate(d){
  dateSel = d;
  $('date-pick').value = d; $('date-clear').hidden = !d;
  tasks = []; loadTasks(false);
}
$('date-pick').onchange = () => setDate($('date-pick').value);
$('date-clear').onclick = () => setDate('');

/* left in the background for 30 minutes: ask again */
let hiddenAt = 0;
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') hiddenAt = Date.now();
  else if (me && hiddenAt && Date.now() - hiddenAt > 1800000 && navigator.onLine){ visit(false); location.reload(); }
});

/* refresh once a minute, only while the first page is on screen */
function refresh(){
  if (!me || flushing || document.visibilityState !== 'visible' || $('modal-bg').style.display === 'flex') return;
  flush(); syncStatus(); storageStatus(); loadLeaves(); loadPins();
  if (view === 'jobs' && tasks.length <= 50) loadTasks(false);
  if (view === 'dash' && me.role === 'admin') loadDashboard();
}
setInterval(refresh, 30000);
window.addEventListener('online', () => { netBar(); flush(); if (me && view === 'jobs') loadTasks(false); });
window.addEventListener('offline', netBar);
document.addEventListener('visibilitychange', refresh);

Promise.all([loadNames(), initBio()]).then(() => {
  const last = recall('tt-last');
  if (names.some(n => n.name === last)) $('login-name').value = last;
  loginLayout();
  // ask who it is on every new opening. Only without signal (when logging in is impossible)
  // does a technician or tech lead carry on with the saved login; the office never does.
  const saved = store.get();
  if (saved && (visit() || (saved.role !== 'admin' && (!navigator.onLine || serverDown)))){ me = saved; start(); }
  else prepareBio();
});
</script>
</body>
</html>
