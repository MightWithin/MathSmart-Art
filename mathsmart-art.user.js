// ==UserScript==
// @name         MathSmart-Art
// @namespace    https://github.com/guoguo/MathStupid
// @version      0.4.3
// @description  北大数院 MathSmart 门户布局、学术报告、公告阅读和附件下载
// @author       guoguo
// @match        https://mathsmart.pku.edu.cn/*
// @match        http://portal.math.pku.edu.cn/*
// @match        https://portal.math.pku.edu.cn/*
// @run-at       document-start
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @grant        GM_xmlhttpRequest
// @grant        unsafeWindow
// @connect      math.pku.edu.cn
// @license      MIT
// @updateURL    https://github.com/MightWithin/MathSmart-Art/releases/latest/download/mathsmart-art.user.js
// @downloadURL  https://github.com/MightWithin/MathSmart-Art/releases/latest/download/mathsmart-art.user.js
// ==/UserScript==

(function () {
  'use strict';

  const CSS = "html.msa:root{--msa-brand: #94070a;--msa-brand-strong: #7a0508;--msa-brand-soft: #faf0f0;--msa-brand-line: #e8c7c8;--msa-bg: #f5f5f7;--msa-surface: #ffffff;--msa-surface-muted: #fafafb;--msa-line: #e6e6eb;--msa-line-soft: #f0f0f3;--msa-ink: #1d1d1f;--msa-ink-2: #55555c;--msa-ink-3: #8a8a91;--msa-on-brand: #ffffff;--msa-on-brand-2: rgb(255 255 255 / .78);--msa-success: #1e8e4e;--msa-warning: #b76e00;--msa-danger: #c62828;--msa-font: -apple-system,BlinkMacSystemFont,\"SF Pro Text\",\"PingFang SC\",\"Hiragino Sans GB\",\"Microsoft YaHei\",sans-serif;--msa-type-caption: 400 12px/20px var(--msa-font);--msa-type-body: 400 14px/22px var(--msa-font);--msa-type-body-strong: 500 14px/22px var(--msa-font);--msa-type-reading: 400 14px/26px var(--msa-font);--msa-type-title: 600 16px/24px var(--msa-font);--msa-type-heading: 600 20px/28px var(--msa-font);--msa-type-display: 600 24px/32px var(--msa-font);--msa-space-1: 4px;--msa-space-2: 8px;--msa-space-3: 12px;--msa-space-4: 16px;--msa-space-5: 24px;--msa-space-6: 32px;--msa-space-7: 48px;--msa-radius-s: 8px;--msa-radius-m: 12px;--msa-radius-l: 16px;--msa-shadow-card: 0 1px 2px rgb(0 0 0 / .05);--msa-shadow-pop: 0 8px 24px rgb(0 0 0 / .12);--msa-ease: .15s ease;--msa-gutter: clamp(16px,4vw,32px);--msa-page: min(var(--msa-page-max,1120px),calc(100vw - var(--msa-gutter) - var(--msa-gutter)));--msa-page-left: calc((100vw - var(--msa-page)) / 2);--msa-control: 36px;--theme-color: var(--msa-brand);--theme-color-rgb: 148,7,10;--theme-color-dark: var(--msa-brand-strong);--primary: var(--msa-brand);--app-table-hover-bg: var(--msa-brand-soft);--app-table-stripe-bg: var(--msa-surface-muted);--el-color-primary: var(--msa-brand);--el-color-primary-rgb: 148,7,10;--el-color-primary-light-3: color-mix(in srgb,var(--msa-brand) 70%,white);--el-color-primary-light-5: color-mix(in srgb,var(--msa-brand) 50%,white);--el-color-primary-light-7: color-mix(in srgb,var(--msa-brand) 30%,white);--el-color-primary-light-8: color-mix(in srgb,var(--msa-brand) 20%,white);--el-color-primary-light-9: var(--msa-brand-soft);--el-color-primary-dark-2: var(--msa-brand-strong);--el-color-success: var(--msa-success);--el-color-warning: var(--msa-warning);--el-color-danger: var(--msa-danger);--el-color-error: var(--msa-danger);--el-color-info: var(--msa-ink-3);--el-font-family: var(--msa-font);--el-font-size-base: 14px;--el-text-color-primary: var(--msa-ink);--el-text-color-regular: var(--msa-ink-2);--el-text-color-secondary: var(--msa-ink-3);--el-text-color-placeholder: var(--msa-ink-3);--el-bg-color-page: var(--msa-bg);--el-bg-color: var(--msa-surface);--el-bg-color-overlay: var(--msa-surface);--el-fill-color-light: var(--msa-bg);--el-fill-color-lighter: var(--msa-surface-muted);--el-border-color: var(--msa-line);--el-border-color-light: var(--msa-line);--el-border-color-lighter: var(--msa-line-soft);--el-border-radius-base: var(--msa-radius-s);--el-border-radius-small: var(--msa-radius-s);--el-border-radius-round: 999px;--el-box-shadow-light: var(--msa-shadow-card);--el-box-shadow: var(--msa-shadow-pop);--el-transition-duration: .15s}html.msa{background: var(--msa-bg) !important}html.msa body{margin: 0;background: transparent !important;color: var(--msa-ink);font-family: var(--msa-font) !important;-webkit-font-smoothing: antialiased;-moz-osx-font-smoothing: grayscale}html.msa:is(.msa-on-home,.msa-on-native) #app{background: transparent !important}html.msa ::selection{background: color-mix(in srgb,var(--msa-brand) 16%,transparent)}html.msa *{scrollbar-width: thin;scrollbar-color: rgb(0 0 0 / .2) transparent}html.msa .msa-hidden.msa-hidden.msa-hidden.msa-hidden,html.msa [class*=\"msa-x-\"][class][class][class]{display: none !important}html.msa .msa-link{padding: 0;border: 0;background: none;color: var(--msa-brand);font: var(--msa-type-body);text-decoration: none;cursor: pointer}html.msa .msa-link:hover{color: var(--msa-brand-strong);text-decoration: underline;text-underline-offset: 3px}html.msa .msa-badge{flex: none;padding: 0 6px;border-radius: var(--msa-radius-s);background: var(--msa-brand-soft);color: var(--msa-brand);font: var(--msa-type-caption);white-space: nowrap}html.msa .msa-status{margin: 0;padding: var(--msa-space-4) 0;color: var(--msa-ink-2);font: var(--msa-type-body)}html.msa .msa-status .msa-link{margin-left: var(--msa-space-2)}html.msa :is(.msa-shell,.msa-home,.msa-card) :is(a,button,input,[tabindex]):focus-visible{outline: 2px solid var(--msa-brand);outline-offset: 2px}html.msa .msa-shell :is(a,button,input,[tabindex]):focus-visible{outline-color: var(--msa-on-brand)}html.msa .msa-shell .msa-popover :is(a,button):focus-visible{outline-color: var(--msa-brand);outline-offset: -2px}html.msa .msa-card .msa-pagehead .msa-pagehead__title:is(:focus,:focus-visible){outline: none}html.msa.msa-wait #app>:not(.msa-shell){opacity: 0 !important}html.msa.msa-wait #app :not(.msa-shell,.msa-shell *){transition: none !important}html.msa.msa-wait::before{content: '加载中…';position: fixed;inset: 0;z-index: 1;pointer-events: none;display: grid;place-items: center;color: var(--msa-ink-3);font: var(--msa-type-body);animation: msa-wait-in .2s .2s both}@keyframes msa-wait-in{from{opacity: 0}}html.msa .el-card,html.msa :is(.table-card,.stat-card,.filter-card,.list-card,.action-card,.form-card,.info-card,.metric-card,.calendar-card,.search-card,.status-card,.student-card,.room-card,.filter-bar,.action-bar){border: 1px solid var(--msa-line) !important;border-radius: var(--msa-radius-m) !important;background: var(--msa-surface) !important;box-shadow: var(--msa-shadow-card) !important;transform: none !important}html.msa .el-card__header{padding: 14px 20px !important;border-bottom: 1px solid var(--msa-line-soft) !important}html.msa .el-button{border-radius: var(--msa-radius-s) !important;font-weight: 500}html.msa .el-button--primary:not(.is-plain,.is-text,.is-link){border-color: var(--msa-brand) !important;background: var(--msa-brand) !important;color: var(--msa-on-brand) !important}html.msa .el-button--primary:not(.is-plain,.is-text,.is-link,.is-disabled):is(:hover,:active){border-color: var(--msa-brand-strong) !important;background: var(--msa-brand-strong) !important}html.msa .el-button--primary.is-disabled:not(.is-plain,.is-text,.is-link){opacity: .45}html.msa .el-button.is-link{height: auto !important;padding: 2px 4px !important;border: 0 !important;background: none !important;box-shadow: none !important}html.msa .el-button--primary.is-link{color: var(--msa-brand) !important}html.msa .el-button--success.is-link{color: var(--el-color-success-dark-2,#2f7d4f) !important}html.msa .el-button--danger.is-link{color: var(--el-color-danger,#c0392b) !important}html.msa .el-button.is-link:hover{text-decoration: underline;text-underline-offset: 3px}html.msa .el-button.is-round{border-radius: 999px !important}html.msa .el-button.is-circle{border-radius: 50% !important}html.msa :is(.el-input__wrapper,.el-textarea__inner,.el-select__wrapper){border-radius: var(--msa-radius-s) !important;box-shadow: 0 0 0 1px var(--msa-line) inset !important}html.msa :is(.el-input__wrapper,.el-textarea__inner,.el-select__wrapper):hover{box-shadow: 0 0 0 1px var(--msa-ink-3) inset !important}html.msa :is(.el-input__wrapper.is-focus,.el-select__wrapper.is-focused,.el-textarea__inner:focus){box-shadow: 0 0 0 1px var(--msa-brand) inset,0 0 0 3px color-mix(in srgb,var(--msa-brand) 14%,transparent) !important}html.msa .el-table{--el-table-border-color: var(--msa-line-soft);--el-table-header-bg-color: var(--msa-surface-muted);--el-table-row-hover-bg-color: var(--msa-brand-soft);border-radius: var(--msa-radius-s)}html.msa .el-table th.el-table__cell{background: var(--msa-surface-muted) !important;color: var(--msa-ink-2) !important;font: var(--msa-type-caption);font-weight: 600 !important}html.msa .el-overlay{background-color: rgb(0 0 0 / .36) !important}html.msa :is(.el-dialog,.el-message-box){border-radius: var(--msa-radius-l) !important;box-shadow: var(--msa-shadow-pop) !important}html.msa .el-dialog__title{font: var(--msa-type-heading) !important;color: var(--msa-ink)}html.msa :is(.el-popper.is-light,.el-dropdown__popper,.el-select__popper,.el-picker__popper){border: 1px solid var(--msa-line) !important;border-radius: var(--msa-radius-m) !important;box-shadow: var(--msa-shadow-pop) !important}html.msa :is(.el-select-dropdown__item,.el-dropdown-menu__item){margin: 0 4px;border-radius: var(--msa-radius-s)}html.msa :is(.el-message,.el-notification){border: 1px solid var(--msa-line) !important;border-radius: var(--msa-radius-m) !important;box-shadow: var(--msa-shadow-pop) !important}html.msa .el-menu{margin: 0;padding-left: 0;border-right: 0 !important;background: transparent !important;list-style: none}html.msa .el-menu--vertical:not(.el-menu--collapse) :is(.el-menu-item,.el-sub-menu__title){height: 40px;margin: 2px 8px;border-radius: var(--msa-radius-s);line-height: 40px}html.msa .el-menu-item.is-active{background: var(--msa-brand-soft) !important;color: var(--msa-brand) !important;font-weight: 500}html.msa .el-tag{border-radius: var(--msa-radius-s) !important}html.msa .el-tabs__item.is-active{font-weight: 600}html.msa .el-tabs__nav-wrap::after{height: 1px !important;background: var(--msa-line-soft) !important}html.msa .el-pagination.is-background :is(.el-pager li,.btn-prev,.btn-next){border-radius: var(--msa-radius-s) !important}html.msa .el-pagination.is-background .el-pager li.is-active{background: var(--msa-brand) !important;color: var(--msa-on-brand) !important}html.msa :is(.page-header,.page-head){padding-inline: 0 !important;border: 0 !important;background: transparent !important;box-shadow: none !important}html.msa :is(.description,.muted,.stat-label,.empty-state){color: var(--msa-ink-3) !important}html.msa .stat-value{color: var(--msa-ink) !important;font-variant-numeric: tabular-nums}html.msa .el-drawer{max-width: 100vw;border-radius: var(--msa-radius-l) 0 0 var(--msa-radius-l);background: var(--msa-surface) !important;box-shadow: var(--msa-shadow-pop) !important;color: var(--msa-ink);font: var(--msa-type-body);overflow: hidden}html.msa .el-drawer.ltr{border-radius: 0 var(--msa-radius-l) var(--msa-radius-l) 0}html.msa .el-drawer__header{align-items: center;margin: 0 !important;padding: 14px 12px 14px 20px !important;border-bottom: 1px solid var(--msa-line-soft);color: var(--msa-ink) !important}html.msa .el-drawer__title{color: var(--msa-ink);font: var(--msa-type-title) !important}html.msa .el-drawer__close-btn{display: inline-flex;align-items: center;justify-content: center;width: 28px;height: 28px;padding: 0;border-radius: var(--msa-radius-s);color: var(--msa-ink-3) !important}html.msa .el-drawer__close-btn:hover{background: var(--msa-brand-soft);color: var(--msa-brand) !important}html.msa .el-drawer__close-btn:hover .el-icon{color: inherit !important}html.msa .el-drawer__body{padding: var(--msa-space-4) 20px !important;font: var(--msa-type-body)}html.msa .el-drawer__footer{padding: var(--msa-space-3) 20px !important;border-top: 1px solid var(--msa-line-soft)}html.msa .el-drawer__footer .el-button{height: var(--msa-control) !important;padding: 0 var(--msa-space-4) !important;font: var(--msa-type-body) !important}html.msa .el-drawer .detail-header{padding-bottom: var(--msa-space-3) !important;border-bottom: 1px solid var(--msa-line-soft) !important}html.msa .el-drawer .detail-title{color: var(--msa-ink) !important;font: var(--msa-type-title) !important}html.msa .el-drawer .detail-section{margin-top: var(--msa-space-5) !important}html.msa .el-drawer .section-title{margin: 0 0 var(--msa-space-2) !important;padding: 0 !important;border: 0 !important;color: var(--msa-ink-2) !important;font: var(--msa-type-body-strong) !important}html.msa .el-drawer .section-title::before,html.msa .el-drawer .section-title::after{display: none !important}html.msa .el-drawer .el-descriptions__table{border-collapse: separate;border-spacing: 0;border: 1px solid var(--msa-line);border-radius: var(--msa-radius-s);overflow: hidden}html.msa .el-drawer .el-descriptions__cell{padding: 9px var(--msa-space-3) !important;border: 0 !important;border-bottom: 1px solid var(--msa-line-soft) !important;font: var(--msa-type-body) !important}html.msa .el-drawer .el-descriptions__table tr:last-child>.el-descriptions__cell{border-bottom: 0 !important}html.msa .el-drawer .el-descriptions__label{width: 1%;background: var(--msa-surface-muted) !important;color: var(--msa-ink-3) !important;font-weight: 400 !important;white-space: nowrap}html.msa .el-drawer .el-descriptions__content{color: var(--msa-ink) !important;overflow-wrap: anywhere}html.msa .el-drawer .time-slot-list{padding: var(--msa-space-2) var(--msa-space-3) !important;border: 1px solid var(--msa-line) !important;border-radius: var(--msa-radius-s) !important;background: var(--msa-surface-muted) !important}html.msa .el-drawer .time-slot-item{color: var(--msa-ink) !important;font: var(--msa-type-body) !important;font-variant-numeric: tabular-nums}html.msa .el-drawer .attendee-card{padding: var(--msa-space-2) var(--msa-space-3) !important;border: 1px solid var(--msa-line) !important;border-radius: var(--msa-radius-s) !important;background: var(--msa-surface) !important}html.msa .el-drawer .attendee-name{color: var(--msa-ink) !important;font: var(--msa-type-body) !important}@media (max-width: 640px){html.msa .el-drawer{width: 100vw !important;border-radius: 0}html.msa .el-drawer .el-descriptions__table,html.msa .el-drawer .el-descriptions__table :is(tbody,tr){display: block}html.msa .el-drawer .el-descriptions__table tr{display: grid;grid-template-columns: auto minmax(0,1fr)}html.msa .el-drawer .el-descriptions__label{width: auto}}html.msa .el-message-box{--el-messagebox-width: min(400px,calc(100vw - 32px));box-sizing: border-box;width: min(400px,calc(100vw - 32px)) !important;max-width: none !important;padding: 0 !important;border: 0 !important;background: var(--msa-surface) !important;color: var(--msa-ink);font: var(--msa-type-body);overflow: hidden}html.msa .el-message-box__header{display: flex;align-items: center;gap: var(--msa-space-2);margin: 0 !important;padding: 14px 44px 14px 20px !important;border-bottom: 1px solid var(--msa-line-soft)}html.msa .el-message-box__title{display: flex;align-items: center;gap: var(--msa-space-2);min-width: 0;color: var(--msa-ink) !important;font: var(--msa-type-title) !important;line-height: 24px !important}html.msa .el-message-box__headerbtn{top: 12px !important;right: 12px !important;display: inline-flex;align-items: center;justify-content: center;width: 28px !important;height: 28px !important;padding: 0;border-radius: var(--msa-radius-s)}html.msa .el-message-box__headerbtn .el-message-box__close{color: var(--msa-ink-3) !important}html.msa .el-message-box__headerbtn:hover{background: var(--msa-brand-soft)}html.msa .el-message-box__headerbtn:hover .el-message-box__close{color: var(--msa-brand) !important}html.msa .el-message-box__content{padding: var(--msa-space-4) 20px !important;color: var(--msa-ink) !important;font: var(--msa-type-body) !important}html.msa .el-message-box__container{display: flex;align-items: flex-start;gap: var(--msa-space-2)}html.msa .el-message-box__status{position: static !important;flex: none;margin: 1px 0 0;transform: none !important;color: var(--msa-brand) !important;font-size: 20px !important}html.msa .el-message-box__status.el-message-box-icon--success{color: var(--msa-success) !important}html.msa .el-message-box__message{min-width: 0;margin: 0 !important;padding: 0 !important;overflow-wrap: anywhere}html.msa .el-message-box__message p{margin: 0;color: var(--msa-ink);font: var(--msa-type-body);line-height: 22px !important}html.msa .el-message-box__input{padding-top: var(--msa-space-3) !important}html.msa .el-message-box__btns{display: flex;flex-wrap: wrap;justify-content: flex-end;gap: var(--msa-space-2);padding: var(--msa-space-3) 20px !important;border-top: 1px solid var(--msa-line-soft)}html.msa .el-message-box__btns .el-button{height: var(--msa-control) !important;margin: 0 !important;padding: 0 var(--msa-space-4) !important;font: var(--msa-type-body) !important}html.msa .el-message-box--center :is(.el-message-box__header,.el-message-box__title,.el-message-box__container,.el-message-box__btns){justify-content: flex-start;text-align: left}html.msa .el-message-box--center .el-message-box__btns{justify-content: flex-end}html.msa .el-popper.el-popover:has(>.el-popconfirm){position: fixed !important;inset: 50% auto auto 50% !important;box-sizing: border-box;width: min(360px,calc(100vw - 32px)) !important;min-width: 0 !important;margin: 0 !important;padding: 20px !important;border: 0 !important;border-radius: var(--msa-radius-l) !important;background: var(--msa-surface) !important;box-shadow: var(--msa-shadow-pop),0 0 0 100vmax rgb(0 0 0 / .36) !important;color: var(--msa-ink);transform: translate(-50%,-50%) !important;z-index: 3000 !important}html.msa .el-popper.el-popover:has(>.el-popconfirm)>.el-popper__arrow{display: none !important}html.msa .el-popconfirm__main{display: flex;align-items: flex-start;gap: var(--msa-space-2);margin: 0 0 var(--msa-space-4) !important;color: var(--msa-ink);font: var(--msa-type-body) !important}html.msa .el-popconfirm__icon{flex: none;margin: 1px 0 0 !important;color: var(--msa-brand) !important;font-size: 20px !important}html.msa .el-popconfirm__action{display: flex;justify-content: flex-end;gap: var(--msa-space-2);margin: 0 !important}html.msa .el-popconfirm__action .el-button{height: var(--msa-control) !important;min-width: 64px;margin: 0 !important;padding: 0 var(--msa-space-4) !important;border-radius: var(--msa-radius-s) !important;font: var(--msa-type-body) !important}html.msa .el-popconfirm__action .el-button.is-text{border: 1px solid var(--msa-line) !important;background: var(--msa-surface) !important;color: var(--msa-ink-2) !important}html.msa .el-popconfirm__action .el-button.is-text:hover{border-color: var(--msa-brand-line) !important;color: var(--msa-brand) !important}html.msa .msa-shell{position: relative;margin: 0 0 28px;background: var(--msa-brand);color: var(--msa-on-brand);font: var(--msa-type-body)}html.msa .msa-shell::after{content: '';position: absolute;z-index: -1;inset: calc(100% - 1px) 0 auto;height: 96px;pointer-events: none;background: linear-gradient(to bottom,var(--msa-brand) 0%,color-mix(in srgb,var(--msa-brand) 90%,transparent) 12%,color-mix(in srgb,var(--msa-brand) 72%,transparent) 27%,color-mix(in srgb,var(--msa-brand) 50%,transparent) 44%,color-mix(in srgb,var(--msa-brand) 30%,transparent) 60%,color-mix(in srgb,var(--msa-brand) 14%,transparent) 76%,color-mix(in srgb,var(--msa-brand) 4%,transparent) 90%,transparent 100%)}html.msa .msa-topbar__inner{box-sizing: border-box;width: var(--msa-page);margin-left: var(--msa-page-left)}html.msa .msa-topbar__inner{display: flex;align-items: center;gap: var(--msa-space-2) var(--msa-space-4);min-height: 60px;padding-top: var(--msa-space-3)}html.msa .msa-brand{flex: none;margin-right: var(--msa-space-2);color: var(--msa-on-brand);font: var(--msa-type-heading);letter-spacing: -.01em;text-decoration: none}html.msa .msa-nav{display: flex;flex: none;align-items: center;gap: var(--msa-space-1);margin-right: auto}html.msa .msa-nav__link,html.msa .msa-account__trigger{box-sizing: border-box;display: flex;flex: none;align-items: center;gap: 6px;height: var(--msa-control);padding: 0 var(--msa-space-3);border: 0;border-radius: var(--msa-radius-s);background: transparent;color: var(--msa-on-brand-2);font: var(--msa-type-body-strong);text-decoration: none;white-space: nowrap;cursor: pointer;transition: background var(--msa-ease),color var(--msa-ease)}html.msa .msa-nav__link[hidden]{display: none}html.msa :is(.msa-nav__link,.msa-account__trigger):is(:hover,[aria-current],[aria-expanded=\"true\"]),html.msa .msa-nav__group:is(:hover,.is-current){background: rgb(255 255 255 / .14);color: var(--msa-on-brand)}html.msa .msa-nav__group{position: relative;display: flex;border-radius: var(--msa-radius-s);color: var(--msa-on-brand-2);transition: background var(--msa-ease)}html.msa .msa-nav__group .msa-nav__link{background: transparent;color: inherit}html.msa .msa-nav__group--links .msa-nav__link{border: 0;cursor: pointer}html.msa .msa-account__trigger--login::after{display: none}html.msa .msa-search{position: relative;display: flex;flex: 0 1 260px;min-width: 0;height: var(--msa-control);border: 1px solid rgb(255 255 255 / .22);border-radius: var(--msa-radius-s);background: rgb(255 255 255 / .14);color: var(--msa-on-brand);transition: background var(--msa-ease),color var(--msa-ease)}html.msa .msa-search[hidden]{display: none}html.msa .msa-search:focus-within{border-color: var(--msa-on-brand);background: rgb(255 255 255 / .22)}html.msa .msa-shell .msa-search input:is(:focus,:focus-visible){outline: none}html.msa .msa-search input{flex: 1;min-width: 0;padding: 0 0 0 var(--msa-space-3);border: 0;outline: 0;background: transparent;color: inherit;font: var(--msa-type-body);-webkit-appearance: none;appearance: none}html.msa .msa-search input::placeholder{color: var(--msa-on-brand-2);opacity: 1}html.msa .msa-search input::-webkit-search-cancel-button{display: none}html.msa .msa-search button{position: relative;flex: none;width: var(--msa-control);padding: 0;border: 0;border-radius: 0 var(--msa-radius-s) var(--msa-radius-s) 0;background: transparent;color: inherit;cursor: pointer}html.msa .msa-search button::before,html.msa .msa-search button::after{content: '';position: absolute}html.msa .msa-search button::before{top: calc(50% - 7px);left: calc(50% - 7px);width: 9px;height: 9px;border: 1.5px solid currentColor;border-radius: 50%}html.msa .msa-search button::after{top: calc(50% + 4px);left: calc(50% + 2px);width: 6px;height: 1.5px;background: currentColor;transform: rotate(45deg)}html.msa .msa-account{position: relative;flex: none}html.msa .msa-account[hidden]{display: none}html.msa .msa-account__trigger{max-width: 180px;color: var(--msa-on-brand)}html.msa .msa-account__name{overflow: hidden;text-overflow: ellipsis}html.msa .msa-account__trigger{display: inline-flex;align-items: center;gap: 6px}html.msa .msa-account__icon{flex: none;width: 18px;height: 18px;fill: none;stroke: currentColor;stroke-width: 1.5;stroke-linecap: round}html.msa .msa-popover{position: absolute;z-index: 30;top: calc(100% + 6px);left: 0;box-sizing: border-box;min-width: 160px;padding: var(--msa-space-1);border: 1px solid var(--msa-line);border-radius: var(--msa-radius-m);background: var(--msa-surface);box-shadow: var(--msa-shadow-pop)}html.msa .msa-popover[hidden]{display: none}html.msa .msa-popover::before{content: '';position: absolute;inset: -8px 0 auto;height: 8px}html.msa .msa-account .msa-popover{right: 0;left: auto}html.msa .msa-popover__item{box-sizing: border-box;display: block;width: 100%;padding: 7px var(--msa-space-3);border: 0;border-radius: var(--msa-radius-s);background: transparent;color: var(--msa-ink);font: var(--msa-type-body);text-align: left;text-decoration: none;white-space: nowrap;cursor: pointer}html.msa .msa-popover__item:is(:hover,[aria-current]){background: var(--msa-brand-soft);color: var(--msa-brand)}html.msa .msa-popover__group{margin: 0;padding: 6px var(--msa-space-3) 2px;color: var(--msa-ink-3);font: var(--msa-type-caption)}html.msa .msa-switch{position: relative;flex: none}html.msa .msa-switch[hidden]{display: none}html.msa .msa-switch__trigger{display: inline-flex;align-items: center;gap: var(--msa-space-2);height: 32px;margin: -4px calc(-1 * var(--msa-space-2)) -4px 0;padding: 0 var(--msa-space-3);border: 0;border-radius: var(--msa-radius-s);background: transparent;color: var(--msa-ink-2);font: var(--msa-type-body);white-space: nowrap;cursor: pointer;transition: background var(--msa-ease),color var(--msa-ease)}html.msa .msa-switch__trigger:is(:hover,[aria-expanded=\"true\"]){background: var(--msa-brand-soft);color: var(--msa-brand)}html.msa .msa-switch__trigger::after{content: '';flex: none;width: 6px;height: 6px;margin-top: -3px;border: solid currentColor;border-width: 0 1.5px 1.5px 0;transform: rotate(45deg);transition: transform var(--msa-ease),margin var(--msa-ease)}html.msa .msa-switch__trigger[aria-expanded=\"true\"]::after{margin-top: 3px;transform: rotate(225deg)}html.msa .msa-switch .msa-popover{right: calc(-1 * var(--msa-space-2));left: auto}html.msa .msa-popover__item--danger{margin-top: var(--msa-space-1);border-top: 1px solid var(--msa-line-soft);border-radius: 0 0 var(--msa-radius-s) var(--msa-radius-s);color: var(--msa-brand)}@media (max-width: 880px){html.msa .msa-topbar__inner{flex-wrap: wrap;padding: var(--msa-space-4) 0 var(--msa-space-2)}html.msa .msa-brand{flex: 1}html.msa .msa-account{order: 1}html.msa .msa-nav{order: 2;flex: 0 0 100%;min-width: 0;margin-right: 0;flex-wrap: wrap}html.msa .msa-nav__group--links .msa-popover{right: 0;left: auto}html.msa .msa-search{order: 3;flex: 0 0 100%}html.msa .msa-account__trigger{max-width: 132px}}@media (max-width: 400px){html.msa .msa-nav{gap: 0}html.msa .msa-nav :is(.msa-nav__link,.msa-nav__group>a){padding-inline: var(--msa-space-2)}}html.msa .msa-dialog-wrap{position: fixed;inset: 0;z-index: 3000;display: grid;place-items: center;padding: var(--msa-space-4);background: rgb(0 0 0 / .36)}html.msa .msa-dialog{box-sizing: border-box;display: flex;flex-direction: column;width: min(480px,100%);max-height: 100%;border-radius: var(--msa-radius-l);background: var(--msa-surface);box-shadow: var(--msa-shadow-pop);color: var(--msa-ink);font: var(--msa-type-body);overflow: hidden}html.msa .msa-dialog__head{display: flex;align-items: center;justify-content: space-between;gap: var(--msa-space-3);padding: 14px 12px 14px 20px;border-bottom: 1px solid var(--msa-line-soft)}html.msa .msa-dialog__title{margin: 0;font: var(--msa-type-title)}html.msa .msa-dialog__close{width: 28px;height: 28px;padding: 0;border: 0;border-radius: var(--msa-radius-s);background: none;color: var(--msa-ink-3);font-size: 20px;line-height: 1;cursor: pointer}html.msa .msa-dialog__close:hover{background: var(--msa-brand-soft);color: var(--msa-brand)}html.msa .msa-dialog__body{padding: var(--msa-space-1) 20px;overflow-y: auto}html.msa .msa-setting{display: flex;align-items: center;gap: var(--msa-space-4);padding: var(--msa-space-3) 0;border-bottom: 1px solid var(--msa-line-soft)}html.msa .msa-setting:last-child{border-bottom: 0}html.msa .msa-setting__text{display: flex;flex: 1;flex-direction: column;gap: 2px;min-width: 0}html.msa .msa-setting__title{color: var(--msa-ink);font: var(--msa-type-body)}html.msa .msa-setting__note{color: var(--msa-ink-3);font: var(--msa-type-caption)}html.msa .msa-toggle{position: relative;flex: none;box-sizing: border-box;width: 36px;height: 20px;padding: 0;border: 0;border-radius: 10px;background: var(--msa-line);cursor: pointer;-webkit-appearance: none;appearance: none;transition: background var(--msa-ease)}html.msa .msa-toggle::after{content: '';position: absolute;top: 2px;left: 2px;width: 16px;height: 16px;border-radius: 50%;background: var(--msa-surface);box-shadow: 0 1px 2px rgb(0 0 0 / .25);transition: transform var(--msa-ease)}html.msa .msa-toggle[aria-checked=\"true\"]{background: var(--msa-brand)}html.msa .msa-toggle[aria-checked=\"true\"]::after{transform: translateX(16px)}html.msa .msa-dialog__foot{display: flex;flex-wrap: wrap;align-items: center;justify-content: space-between;gap: var(--msa-space-2) var(--msa-space-4);padding: var(--msa-space-3) 20px;border-top: 1px solid var(--msa-line-soft)}html.msa .msa-dialog__actions{display: flex;align-items: center;gap: var(--msa-space-4);margin-left: auto}html.msa .msa-setting--stack{flex-direction: column;align-items: stretch;gap: var(--msa-space-2)}html.msa .msa-range{display: flex;align-items: center;gap: var(--msa-space-4)}html.msa .msa-range__value{flex: none;min-width: 72px;color: var(--msa-ink-2);font: var(--msa-type-body);font-variant-numeric: tabular-nums;text-align: right}html.msa .msa-range input{flex: 1;min-width: 0;height: 20px;margin: 0;padding: 0;border: 0;background: none;cursor: pointer;-webkit-appearance: none;appearance: none}html.msa .msa-range input:focus{outline: 0}html.msa .msa-range input::-webkit-slider-runnable-track{height: 4px;border-radius: 2px;background: linear-gradient(to right,var(--msa-brand) var(--msa-fill,0%),var(--msa-line) var(--msa-fill,0%))}html.msa .msa-range input::-moz-range-track{height: 4px;border-radius: 2px;background: linear-gradient(to right,var(--msa-brand) var(--msa-fill,0%),var(--msa-line) var(--msa-fill,0%))}html.msa .msa-range input::-webkit-slider-thumb{box-sizing: border-box;width: 16px;height: 16px;margin-top: -6px;border: 2px solid var(--msa-brand);border-radius: 50%;background: var(--msa-surface);box-shadow: 0 0 0 0 transparent;-webkit-appearance: none;appearance: none;transition: box-shadow var(--msa-ease)}html.msa .msa-range input::-moz-range-thumb{box-sizing: border-box;width: 16px;height: 16px;border: 2px solid var(--msa-brand);border-radius: 50%;background: var(--msa-surface);transition: box-shadow var(--msa-ease)}html.msa .msa-range input:is(:hover,:focus-visible,:active)::-webkit-slider-thumb{box-shadow: 0 0 0 4px color-mix(in srgb,var(--msa-brand) 16%,transparent)}html.msa .msa-range input:is(:hover,:focus-visible,:active)::-moz-range-thumb{box-shadow: 0 0 0 4px color-mix(in srgb,var(--msa-brand) 16%,transparent)}html.msa .student-container.msa-home{box-sizing: border-box;display: grid !important;grid-template-columns: minmax(0,1fr) minmax(0,2fr);grid-auto-flow: row;gap: var(--msa-space-4) !important;align-items: stretch;width: var(--msa-page) !important;height: auto !important;min-height: 0 !important;margin: 0 0 0 var(--msa-page-left) !important;padding: 0 0 var(--msa-space-7) !important;overflow: visible !important;background: transparent !important;color: var(--msa-ink);font: var(--msa-type-body)}html.msa .msa-home>:is(.top-section,.student-main-content){display: contents !important}html.msa .msa-home>:is(.top-section,.student-main-content)>*{grid-column: 1 / -1 !important;grid-row: auto !important;min-width: 0;margin: 0 !important}html.msa.msa-on-home .floating-back-wrap{display: none !important}html.msa .msa-home [data-msa-section]{--msa-col: 1;--msa-order: 0;display: flex !important;flex-direction: column;grid-column: var(--msa-col) !important;grid-row: var(--msa-rows,auto / span 320) !important;order: var(--msa-order) !important;width: auto !important;height: auto !important;min-height: 0 !important;overflow: hidden;align-self: start}html.msa .student-container.msa-home:not(.msa-home--board,.msa-home--detail){grid-auto-rows: 1px;row-gap: 0 !important}html.msa .msa-home:not(.msa-home--board,.msa-home--detail) :is(.msa-note,.welcome-banner){grid-column: 1 / -1 !important;grid-row: var(--msa-rows,auto / span 60) !important;align-self: start}html.msa .msa-home [data-msa-section=\"today\"]{--msa-order: 0;align-items: center;padding: 28px 20px;text-align: center}html.msa .msa-today__main{display: flex;flex-wrap: wrap;align-items: baseline;justify-content: center;gap: 0 var(--msa-space-3);margin: 0;color: var(--msa-ink);font: 600 24px/32px var(--msa-font)}html.msa .msa-today__main strong{color: var(--msa-brand);font-weight: 600}html.msa .msa-today__note{margin: var(--msa-space-2) 0 0;color: var(--msa-ink-3);font: var(--msa-type-caption);font-variant-numeric: tabular-nums}html.msa .msa-home:is(.msa-home--searching,.msa-home--board,.msa-home--detail) [data-msa-section=\"today\"]{display: none !important}html.msa .msa-home [data-msa-section=\"services\"]{--msa-order: 1}html.msa .msa-home [data-msa-section=\"tasks\"]{--msa-order: 2}html.msa .msa-home [data-msa-section=\"academic\"]{--msa-order: 1;--msa-col: 2}html.msa .msa-home [data-msa-section=\"college\"]{--msa-order: 2;--msa-col: 2}html.msa .msa-home [data-msa-section=\"garden\"]{--msa-order: 3;--msa-col: 2}html.msa .msa-home [data-msa-section=\"seminars\"]{--msa-order: 4;--msa-col: 2}html.msa .msa-home [data-msa-section=\"announcement\"]{--msa-order: 5;--msa-col: 2}html.msa .msa-home--account .welcome-banner{display: none !important}html.msa .msa-home .welcome-banner{order: 0}html.msa .msa-home [data-msa-section]>.el-card__header{flex: none;padding: 14px 20px !important}html.msa .msa-home [data-msa-section]>.el-card__body{flex: none;padding: 0 20px var(--msa-space-2) !important;overflow: visible !important}html.msa .msa-home :is(.card-header-flex,.msa-seminars>.el-card__header){display: flex;align-items: center;justify-content: space-between;gap: var(--msa-space-3)}html.msa .msa-home :is(.card-header-title,.services-title){margin: 0 !important;color: var(--msa-ink) !important;font: var(--msa-type-title) !important}html.msa .msa-more{flex: none;margin-left: auto;color: var(--msa-brand);font: var(--msa-type-body);text-decoration: none;white-space: nowrap}html.msa .msa-more:hover{color: var(--msa-brand-strong);text-decoration: underline;text-underline-offset: 3px}html.msa .msa-home:not(.msa-home--searching) .notice-section .notice-item-student:nth-child(n+7),html.msa .msa-home:not(.msa-home--searching) .notice-section .notice-item-student:nth-child(n+7 of .notice-item-student){display: none !important}html.msa .msa-home .notice-section .notice-item-student:not(.msa-row,.msa-rawrow){box-sizing: border-box !important;height: 45px !important;min-height: 0 !important;margin: 0 !important;padding: 0 !important;border: 0 !important;border-bottom: 1px solid var(--msa-line-soft) !important;background: none !important;box-shadow: none !important;overflow: hidden !important}html.msa .msa-home .notice-section .notice-item-student:not(.msa-row,.msa-rawrow)>*{visibility: hidden !important}html.msa .msa-home .msa-row{margin: 0 !important;padding: 0 !important;border: 0 !important;border-bottom: 1px solid var(--msa-line-soft) !important;border-radius: 0 !important;background: none !important;box-shadow: none !important;transform: none !important;cursor: pointer}html.msa .msa-home .msa-row:last-child,html.msa .msa-home .msa-row:not(.msa-hidden):has(+ .msa-row.msa-hidden):not(:has(~ .msa-row:not(.msa-hidden))){border-bottom: 0 !important}html.msa .msa-home .msa-row :has(>.msa-row__link){display: flex !important;align-items: baseline !important;gap: var(--msa-space-3) !important;min-height: 0 !important;margin: 0 !important;padding: 0 !important}html.msa .msa-home [data-msa-section] .msa-row .msa-row__link{padding: 11px 0}html.msa .msa-home .msa-row :is(.notice-title-text,.notice-summary,.notice-date,.el-link,.el-tag){display: none !important}html.msa .msa-row__link{flex: 1;min-width: 0;color: var(--msa-ink);font: var(--msa-type-body);text-decoration: none;overflow-wrap: anywhere}html.msa .msa-home [data-msa-section] .msa-row__link{overflow: hidden;text-overflow: ellipsis;white-space: nowrap}html.msa .msa-row:hover .msa-row__link{color: var(--msa-brand)}html.msa .msa-row__date{flex: none;margin: 0 !important;color: var(--msa-ink-3) !important;font: var(--msa-type-caption) !important;font-variant-numeric: tabular-nums;white-space: nowrap}html.msa .msa-home [data-msa-section=\"services\"]>.el-card__body{padding: 0 var(--msa-space-3) var(--msa-space-3) !important}html.msa .msa-home .services-title{margin: 0 calc(-1 * var(--msa-space-3)) var(--msa-space-3) !important;padding: 14px 20px !important;border-bottom: 1px solid var(--msa-line-soft)}html.msa .msa-home .service-grid{display: grid !important;grid-template-columns: repeat(2,minmax(0,1fr)) !important;gap: var(--msa-space-1) !important;margin: 0 !important;padding: 0 !important}html.msa .msa-home .service-item{box-sizing: border-box;display: flex !important;flex-direction: row !important;align-items: center !important;justify-content: flex-start !important;gap: var(--msa-space-3);width: auto !important;height: auto !important;min-height: 48px;margin: 0 !important;padding: var(--msa-space-2) !important;border: 0 !important;border-radius: var(--msa-radius-s) !important;background: transparent !important;box-shadow: none !important;color: var(--msa-ink);text-align: left !important;transform: none !important;cursor: pointer;transition: background var(--msa-ease),color var(--msa-ease)}html.msa .msa-home .service-item:hover{background: var(--msa-brand-soft) !important;color: var(--msa-brand)}html.msa .msa-home .service-icon{display: flex !important;flex: none;align-items: center;justify-content: center;width: 32px !important;height: 32px !important;margin: 0 !important;border-radius: var(--msa-radius-s) !important;background: var(--msa-brand-soft) !important;color: var(--msa-brand) !important;font-size: 18px !important;transition: background var(--msa-ease)}html.msa .msa-home .service-icon *{color: inherit !important}html.msa .msa-home .service-item:hover .service-icon{background: var(--msa-surface) !important}html.msa .msa-home .service-name{margin: 0 !important;color: inherit !important;font: var(--msa-type-body) !important;overflow-wrap: anywhere}html.msa .msa-home [data-msa-section=\"tasks\"]>.el-card__body{max-height: 320px;padding: 0 20px !important;overflow-y: auto !important}html.msa .msa-home .todo-left-border{display: none !important}html.msa .msa-home [data-msa-section] :is(.el-button,.el-link){font-size: 14px !important}html.msa .msa-home [data-msa-section] .el-tag{font-size: 12px !important}html.msa .msa-home .todo-list-student{display: flex;flex-direction: column;gap: 0 !important;margin: 0;padding: 0 !important}html.msa .msa-home :is(.todo-item-student,.todo-item){margin: 0 !important;padding: var(--msa-space-3) 0 !important;border: 0 !important;border-bottom: 1px solid var(--msa-line-soft) !important;border-radius: 0 !important;background: none !important;box-shadow: none !important}html.msa .msa-home :is(.todo-item-student,.todo-item):last-child{border-bottom: 0 !important}html.msa .msa-home :is(.todo-item-student,.todo-item) :is(h4,.todo-title-text){margin: 0 !important;color: var(--msa-ink) !important;font: var(--msa-type-body-strong) !important}html.msa .msa-home :is(.todo-item-student,.todo-item) :is(p,.todo-description){margin: 2px 0 0 !important;color: var(--msa-ink-2) !important;font: var(--msa-type-body) !important}html.msa .msa-home .todo-deadline{color: var(--msa-ink-3) !important;font: var(--msa-type-caption) !important;font-variant-numeric: tabular-nums}html.msa .msa-home>.msa-todos{float: none;margin: 0}html.msa .msa-home>.msa-todos>.msa-pagehead{flex: none}html.msa .msa-home>.msa-todos>.msa-list{max-height: 320px;overflow-y: auto}html.msa .msa-home>.msa-todos .msa-todo{flex-wrap: wrap;gap: var(--msa-space-1) var(--msa-space-3)}html.msa .msa-home>.msa-todos .msa-todo__main{flex-basis: 100%}html.msa .msa-home>.msa-todos .msa-todo .msa-link{margin-left: auto}html.msa .msa-home:is(.msa-home--board,.msa-home--detail)>.msa-todos{display: none !important}html.msa .msa-seminars ul{margin: 0;padding: 0;list-style: none}html.msa .msa-seminar{padding: 11px 0;border-bottom: 1px solid var(--msa-line-soft)}html.msa .msa-seminar:last-child,html.msa .msa-seminar:not(.msa-hidden):not(:has(~ .msa-seminar:not(.msa-hidden))){border-bottom: 0}html.msa .msa-seminar__title{display: block;color: var(--msa-ink);font: var(--msa-type-body);text-decoration: none;overflow-wrap: anywhere}html.msa .msa-seminar__title:hover{color: var(--msa-brand)}html.msa .msa-seminar__meta{display: flex;flex-wrap: wrap;gap: 0 var(--msa-space-3);margin: 2px 0 0;color: var(--msa-ink-3);font: var(--msa-type-caption);font-variant-numeric: tabular-nums}html.msa .msa-home.msa-home--searching [data-msa-section]{--msa-col: 1 / -1}html.msa .msa-note{order: -1;margin: 0;padding: 10px 20px;color: var(--msa-ink-2)}html.msa .msa-note[hidden],html.msa .msa-home:is(.msa-home--board,.msa-home--detail) .msa-note{display: none}html.msa .msa-home:is(.msa-home--board,.msa-home--detail)>:is(.top-section,.student-main-content){display: none !important}@media (max-width: 880px){html.msa .student-container.msa-home{grid-template-columns: minmax(0,1fr)}html.msa .msa-home.msa-home [data-msa-section]{--msa-col: 1}html.msa .msa-home.msa-home [data-msa-section=\"today\"]{--msa-order: 0}html.msa .msa-home.msa-home [data-msa-section=\"services\"]{--msa-order: 1}html.msa .msa-home.msa-home [data-msa-section=\"tasks\"]{--msa-order: 2}html.msa .msa-home.msa-home [data-msa-section=\"academic\"]{--msa-order: 3}html.msa .msa-home.msa-home [data-msa-section=\"college\"]{--msa-order: 4}html.msa .msa-home.msa-home [data-msa-section=\"garden\"]{--msa-order: 5}html.msa .msa-home.msa-home [data-msa-section=\"seminars\"]{--msa-order: 6}}html.msa .msa-card{box-sizing: border-box;grid-column: 1 / -1;min-width: 0;border: 1px solid var(--msa-line);border-radius: var(--msa-radius-m);background: var(--msa-surface);box-shadow: var(--msa-shadow-card);color: var(--msa-ink);font: var(--msa-type-body)}html.msa .msa-pagehead{box-sizing: border-box;display: flex;flex-wrap: wrap;align-items: baseline;justify-content: space-between;gap: var(--msa-space-1) var(--msa-space-4);padding: 14px 20px;border-bottom: 1px solid var(--msa-line-soft)}html.msa .msa-pagehead__trail{display: flex;flex: 1 1 auto;flex-wrap: wrap;align-items: baseline;min-width: 0;font: var(--msa-type-title)}html.msa .msa-crumbs{display: contents}html.msa .msa-crumbs[hidden]{display: none}html.msa .msa-crumb{padding: 0;border: 0;background: none;color: var(--msa-ink-3);font: inherit;font-weight: 400;text-decoration: none;cursor: pointer}html.msa .msa-crumb:hover{color: var(--msa-brand)}html.msa .msa-crumb::after{content: '/';margin: 0 var(--msa-space-2);color: var(--msa-ink-3);opacity: .5;pointer-events: none}html.msa .msa-pagehead__title{min-width: 0;margin: 0;color: var(--msa-ink);font: var(--msa-type-title);overflow-wrap: anywhere}html.msa .msa-pagehead__info{display: flex;flex-wrap: wrap;align-items: baseline;gap: var(--msa-space-1) var(--msa-space-4);margin-left: auto}html.msa .msa-pagehead__meta{margin: 0;color: var(--msa-ink-3);font: var(--msa-type-body);font-variant-numeric: tabular-nums}html.msa :is(.msa-pagehead__meta,.msa-pagehead__actions)[hidden]{display: none}html.msa .msa-pagehead--bar{width: var(--msa-page);margin: 0 0 var(--msa-space-4) var(--msa-page-left);border: 1px solid var(--msa-line)}html.msa :is(.msa-board,.msa-article){width: 100%}html.msa .msa-board{padding: 0 0 var(--msa-space-1)}html.msa .msa-board>:is(.msa-status,.msa-list,.msa-pager){margin-inline: 20px}html.msa .msa-list{margin: 0;padding: 0;list-style: none}html.msa .msa-board .msa-list{align-content: start}html.msa .msa-list .msa-row{display: flex;align-items: baseline;gap: var(--msa-space-3);min-width: 0;border-bottom: 1px solid var(--msa-line-soft)}html.msa .msa-list .msa-row:last-child,html.msa .msa-list .msa-row:not(.msa-hidden):not(:has(~ .msa-row:not(.msa-hidden))){border-bottom: 0}html.msa .msa-list .msa-row__link{padding: 11px 0;overflow: hidden;text-overflow: ellipsis;white-space: nowrap}html.msa .msa-list .msa-row__link:hover{color: var(--msa-brand)}html.msa .msa-pager{position: relative;display: flex;flex-wrap: wrap;align-items: center;justify-content: center;gap: var(--msa-space-2) var(--msa-space-4);padding: var(--msa-space-3) 0;border-top: 1px solid var(--msa-line-soft)}html.msa .msa-pager[hidden]{display: none}html.msa .msa-pager__button{height: 32px;padding: 0 var(--msa-space-3);border: 1px solid var(--msa-line);border-radius: var(--msa-radius-s);background: var(--msa-surface);color: var(--msa-ink-2);font: var(--msa-type-body);cursor: pointer}html.msa .msa-pager__button:hover:not(:disabled){border-color: var(--msa-brand-line);color: var(--msa-brand)}html.msa .msa-pager__button:disabled{opacity: .4;cursor: default}html.msa .msa-pager__jump{position: absolute;right: 0;display: inline-flex;align-items: center;gap: var(--msa-space-2);color: var(--msa-ink-3);font: var(--msa-type-body);white-space: nowrap}html.msa .msa-pager__jump input{box-sizing: border-box;width: 44px;height: 32px;padding: 0 var(--msa-space-2);border: 1px solid var(--msa-line);border-radius: var(--msa-radius-s);background: var(--msa-surface);color: var(--msa-ink);font: var(--msa-type-body);font-variant-numeric: tabular-nums;text-align: center;appearance: textfield;-moz-appearance: textfield}html.msa .msa-pager__jump input::-webkit-outer-spin-button,html.msa .msa-pager__jump input::-webkit-inner-spin-button{margin: 0;-webkit-appearance: none}html.msa .msa-pager__jump input:focus{border-color: var(--msa-brand);outline: 0;box-shadow: 0 0 0 3px color-mix(in srgb,var(--msa-brand) 14%,transparent)}@media (max-width: 640px){html.msa .msa-pager__jump{position: static;flex-basis: 100%;justify-content: center}}html.msa .msa-pager__label{color: var(--msa-ink-3);font: var(--msa-type-body);font-variant-numeric: tabular-nums}html.msa .msa-article{padding: 0}html.msa .msa-article__bar{display: flex;flex-wrap: wrap;align-items: baseline;gap: var(--msa-space-1) var(--msa-space-5);margin-top: var(--msa-space-6);padding: 14px 20px;border-top: 1px solid var(--msa-line-soft);font: var(--msa-type-title);font-weight: 400}html.msa .msa-article__nav{padding: 0;border: 0;background: none;color: var(--msa-ink);font: inherit;text-decoration: none;white-space: nowrap;cursor: pointer;transition: color var(--msa-ease)}html.msa .msa-article__nav:hover{color: var(--msa-brand)}html.msa .msa-article__nav[aria-disabled=\"true\"]{color: var(--msa-ink-3);opacity: .6;cursor: default;pointer-events: none}html.msa .msa-article__nav[hidden]{display: none}html.msa .msa-article__files{margin-left: auto;color: var(--msa-brand)}html.msa .msa-article>:is(.msa-status,.msa-article__head,.msa-article__body,.msa-notice-attachments){box-sizing: content-box;max-width: 680px;margin-inline: auto;padding-inline: 20px}html.msa .msa-article__head{margin-top: var(--msa-space-5);padding-bottom: var(--msa-space-4);border-bottom: 1px solid var(--msa-line-soft)}html.msa .msa-article__title{margin: 0;color: var(--msa-ink);font: var(--msa-type-heading);overflow-wrap: anywhere}html.msa .msa-article__title:focus{outline: none}html.msa .msa-article__meta{display: flex;flex-wrap: wrap;align-items: baseline;gap: var(--msa-space-1) var(--msa-space-4);margin: var(--msa-space-2) 0 0;color: var(--msa-ink-3);font: var(--msa-type-body);font-variant-numeric: tabular-nums}html.msa .msa-article__meta:empty{display: none}html.msa .msa-article>.msa-article__body{margin-top: var(--msa-space-5)}html.msa .msa-article__body{color: var(--msa-ink);font: var(--msa-type-reading);overflow-wrap: anywhere;overflow-x: auto}html.msa .msa-article__body:empty{display: none}html.msa .msa-article__body>:first-child{margin-top: 0}html.msa .msa-article__body>:last-child{margin-bottom: 0}html.msa .msa-article__body :is(p,ul,ol,blockquote,pre,table){margin: 0 0 var(--msa-space-4)}html.msa .msa-article__body :is(h1,h2,h3,h4,h5,h6){margin: var(--msa-space-5) 0 var(--msa-space-2);font: var(--msa-type-title)}html.msa .msa-article__body a{color: var(--msa-brand);text-underline-offset: 3px}html.msa .msa-article__body img{max-width: 100%;height: auto;border-radius: var(--msa-radius-s)}html.msa .msa-article__body table{border-collapse: collapse;font: var(--msa-type-body)}html.msa .msa-article__body :is(td,th){padding: 6px var(--msa-space-3);border: 1px solid var(--msa-line)}html.msa .msa-article__body th{background: var(--msa-surface-muted);font-weight: 600}html.msa .msa-article__body blockquote{padding-left: var(--msa-space-4);border-left: 3px solid var(--msa-line);color: var(--msa-ink-2)}@media (min-width: 1200px){html.msa .msa-board .msa-list{display: grid;grid-template-columns: repeat(2,minmax(0,1fr));column-gap: var(--msa-space-7);overflow: hidden}html.msa .msa-board .msa-list .msa-row.msa-row{grid-row: var(--msa-list-row);grid-column: var(--msa-list-col);margin-top: -1px;border-top: 1px solid var(--msa-line-soft);border-bottom: 0}}html.msa .msa-notice-attachments{margin-top: var(--msa-space-5,24px);padding-top: var(--msa-space-4,16px);border-top: 1px solid var(--msa-line-soft,#f0f0f3);scroll-margin-top: var(--msa-space-5,24px)}html.msa .msa-notice-attachments h4{margin: 0 0 var(--msa-space-1,4px);color: var(--msa-ink,#1d1d1f);font: var(--msa-type-title,600 16px/24px system-ui)}html.msa .msa-notice-attachments ul{margin: 0;padding: 0;list-style: none}html.msa .msa-notice-attachments li{display: flex;align-items: baseline;justify-content: space-between;gap: var(--msa-space-3,12px);padding: 9px 0;border-bottom: 1px solid var(--msa-line-soft,#f0f0f3);font: var(--msa-type-body,400 14px/22px system-ui);overflow-wrap: anywhere}html.msa .msa-notice-attachments li:last-child{border-bottom: 0}html.msa .msa-notice-attachments button{flex: none;height: auto;padding: 0;border: 0;background: none;color: var(--msa-brand,#94070a);font: var(--msa-type-body-strong,500 14px/22px system-ui);cursor: pointer}html.msa .msa-notice-attachments button:hover{text-decoration: underline;text-underline-offset: 3px}html.msa .msa-notice-attachments button:disabled{opacity: .5;cursor: default}html.msa .msa-todos{width: var(--msa-page);margin: 0 0 var(--msa-space-4) var(--msa-page-left)}html.msa .msa-todos>:is(.msa-status,.msa-list){margin-inline: 20px}html.msa .msa-todo{display: flex;align-items: baseline;gap: var(--msa-space-3);padding: 11px 0;border-bottom: 1px solid var(--msa-line-soft)}html.msa .msa-todo:last-child{border-bottom: 0}html.msa .msa-todo__main{display: flex;flex: 1;flex-direction: column;min-width: 0}html.msa .msa-todo__title{color: var(--msa-ink);font: var(--msa-type-body);overflow-wrap: anywhere}html.msa .msa-todo__desc{color: var(--msa-ink-3);font: var(--msa-type-caption);overflow-wrap: anywhere}html.msa .msa-todo .msa-link{flex: none}@media (max-width: 520px){html.msa .msa-todo{flex-wrap: wrap;gap: var(--msa-space-1) var(--msa-space-3)}html.msa .msa-todo__main{flex-basis: 100%}html.msa .msa-todo .msa-link{margin-left: auto}}html.msa .msa-wb{width: var(--msa-page);margin: 0 0 var(--msa-space-7) var(--msa-page-left);padding: 0 0 20px}html.msa .msa-wb>:is(.msa-tiles,.msa-status){margin-inline: 20px}html.msa .msa-wb>.msa-tiles{margin-top: 20px}@media (min-width: 960px){html.msa .msa-todos{float: left;width: calc((var(--msa-page) - var(--msa-space-4)) / 3);margin-bottom: var(--msa-space-7)}html.msa .msa-todos + .msa-wb{width: calc((var(--msa-page) - var(--msa-space-4)) * 2 / 3);margin-left: calc(var(--msa-page-left) + (var(--msa-page) - var(--msa-space-4)) / 3 + var(--msa-space-4))}html.msa .msa-todo{flex-wrap: wrap;gap: var(--msa-space-1) var(--msa-space-3)}html.msa .msa-todo__main{flex-basis: 100%}html.msa .msa-todo .msa-link{margin-left: auto}}html.msa .msa-chips{display: flex;flex-wrap: wrap;gap: var(--msa-space-1);margin: var(--msa-space-3) var(--msa-space-2)}html.msa .msa-chip{display: inline-flex;align-items: center;height: 32px;text-decoration: none;padding: 0 var(--msa-space-3);border: 0;border-radius: var(--msa-radius-s);background: transparent;color: var(--msa-ink-2);font: var(--msa-type-body);cursor: pointer;transition: background var(--msa-ease),color var(--msa-ease)}html.msa .msa-chip:hover{color: var(--msa-brand)}html.msa .msa-chip:is([aria-pressed=\"true\"],[aria-current]){background: var(--msa-brand-soft);color: var(--msa-brand);font-weight: 500}html.msa .msa-tiles{display: grid;grid-template-columns: repeat(auto-fill,minmax(min(100%,200px),1fr));grid-auto-rows: 1fr;gap: var(--msa-space-3)}@media (max-width: 520px){html.msa .msa-tiles{grid-template-columns: repeat(2,minmax(0,1fr));gap: var(--msa-space-2)}}html.msa .msa-tile{display: flex;min-width: 0;border: 1px solid var(--msa-line);border-radius: var(--msa-radius-s);background: var(--msa-surface);transition: border-color var(--msa-ease),background var(--msa-ease)}html.msa .msa-tile:is(:hover,:focus-within){border-color: var(--msa-brand-line);background: var(--msa-brand-soft)}html.msa .msa-tile__main{display: flex;flex: 1;align-items: center;gap: var(--msa-space-3);min-width: 0;min-height: 52px;padding: var(--msa-space-2) 0 var(--msa-space-2) var(--msa-space-3);border: 0;border-radius: var(--msa-radius-s);background: none;color: var(--msa-ink);text-align: left;cursor: pointer}html.msa .msa-tile__icon{display: flex;flex: none;align-items: center;justify-content: center;width: 32px;height: 32px;border-radius: var(--msa-radius-s);background: var(--msa-brand-soft);color: var(--msa-brand);transition: background var(--msa-ease)}html.msa .msa-tile__icon svg{width: 18px;height: 18px}html.msa .msa-tile:is(:hover,:focus-within) .msa-tile__icon{background: var(--msa-surface)}html.msa .msa-tile__name{min-width: 0;font: var(--msa-type-body);overflow-wrap: anywhere}html.msa .msa-tile:hover .msa-tile__name{color: var(--msa-brand)}html.msa .msa-tile__star{flex: none;width: var(--msa-control);padding: 0;border: 0;border-radius: var(--msa-radius-s);background: none;color: var(--msa-ink-3);font: 16px/1 var(--msa-font);opacity: 0;cursor: pointer;transition: opacity var(--msa-ease),color var(--msa-ease)}html.msa .msa-tile__star::before{content: '☆'}html.msa .msa-tile__star[aria-pressed=\"true\"]::before{content: '★'}html.msa .msa-tile__star[aria-pressed=\"true\"]{color: var(--msa-brand);opacity: 1}html.msa .msa-tile:hover .msa-tile__star,html.msa .msa-tile__star:focus-visible{opacity: 1}html.msa .msa-tile__star:hover{color: var(--msa-brand)}@media (hover: none){html.msa .msa-tile__star{opacity: 1}}html.msa .msa-workbench :is(.systems-section,.systems-content,.quick-access-section,.quick-access-container){margin-inline: 0 !important;padding-inline: 0 !important;background: transparent !important;box-shadow: none !important}html.msa .msa-workbench-grid{display: grid !important;grid-template-columns: repeat(auto-fit,minmax(min(100%,220px),1fr)) !important;gap: var(--msa-space-4) !important}html.msa.msa-on-native .msa-pagehead--bar{margin-bottom: 0;border-bottom: 1px solid var(--msa-line-soft);border-radius: var(--msa-radius-m) var(--msa-radius-m) 0 0;box-shadow: none}html.msa.msa-on-native #app>:is(.msa-native,.msa-native-body):not(.msa-x-workbench){box-sizing: border-box;width: var(--msa-page) !important;max-width: none !important;height: auto !important;min-height: 0 !important;margin: 0 0 0 var(--msa-page-left) !important;padding: 0 !important;border: 1px solid var(--msa-line);border-top: 0;border-radius: 0;background: var(--msa-surface) !important;color: var(--msa-ink);font: var(--msa-type-body)}html.msa.msa-on-native #app>:is(.msa-native,.msa-native-body):not(.msa-x-workbench):last-of-type,html.msa.msa-on-native #app>:is(.msa-native,.msa-native-body):not(.msa-x-workbench):not(:has(~ :is(.msa-native,.msa-native-body):not([class*=\"msa-x-\"]))){margin-bottom: var(--msa-space-7) !important;border-radius: 0 0 var(--msa-radius-m) var(--msa-radius-m);box-shadow: var(--msa-shadow-card)}html.msa .msa-native .msa-hidden{display: none !important}html.msa.msa-on-native .msa-native-body>.header{display: none !important}html.msa.msa-on-native .msa-native-body>:is(.main-content,.shell-body){display: flex !important;align-items: stretch !important;gap: 0 !important;height: auto !important;overflow: visible !important;background: transparent !important}html.msa.msa-on-native .msa-native-body>:is(.main-content,.shell-body)>:is(.sidebar,.side-menu){position: static !important;box-sizing: border-box;flex: 0 0 200px;width: 200px !important;height: auto !important;padding: var(--msa-space-3) var(--msa-space-2);overflow: visible !important;border: 0;border-right: 1px solid var(--msa-line-soft);background: transparent !important;box-shadow: none !important;transform: none !important}html.msa.msa-on-native .msa-native-body>:is(.main-content,.shell-body)>:is(.content-wrapper,.main-content){box-sizing: border-box;flex: 1 1 0;min-width: 0;height: auto !important;margin: 0 !important;padding: 20px !important;overflow: visible !important;background: transparent !important}html.msa.msa-on-native .msa-native-body .content-inner{margin: 0 !important;padding: 0 !important}html.msa.msa-on-native :is(.msa-native,.msa-native-body),html.msa.msa-on-native .msa-native-body :is(.header,.main-content,.shell-body,.sidebar,.side-menu,.content-wrapper,.content-inner,.page-container){transition: none !important}html.msa.msa-on-native .msa-native-body .el-card{transition-property: border-color,box-shadow,background-color !important}html.msa.msa-on-native .msa-native-body :is(.content-wrapper,.content-inner,.shell-body>.main-content)>:not(.el-overlay,.el-card,.el-alert,.el-table,.el-tabs),html.msa.msa-on-native .msa-native-body .page-container{height: auto !important;min-height: 0 !important;padding: 0 !important;background: transparent !important}html.msa.msa-on-native .msa-native-body :is(.card-view-layout,.room-cards,.progress-layout,.progress-panel,.progress-scroll,.me-tabs .el-tabs__content){height: auto !important;max-height: none !important;overflow: visible !important}html.msa.msa-on-native :is(.msa-native,.msa-native-body) :is(.el-card,.table-card,.stat-card,.list-card,.form-card,.info-card,.room-card,.status-card){border-radius: var(--msa-radius-s) !important;box-shadow: none !important}html.msa.msa-on-native :is(.msa-native,.msa-native-body) :is(.filter-bar,.filter-card,.search-card,.action-bar,.action-card,.activity-filters){padding: 0 !important;border: 0 !important;border-radius: 0 !important;background: transparent !important;box-shadow: none !important}html.msa.msa-on-native :is(.msa-native,.msa-native-body) :is(.filter-card,.search-card,.action-bar,.action-card)>.el-card__body{padding: 0 !important}html.msa.msa-on-native :is(.msa-native,.msa-native-body) :is(.page-header,.page-head){margin: 0 0 var(--msa-space-4) !important;padding: 0 !important}html.msa.msa-on-native :is(.msa-native,.msa-native-body) :is(.page-title,.section-title){color: var(--msa-ink) !important;font: var(--msa-type-title) !important}html.msa.msa-on-native .msa-native-body :is(.overview-shell>.topbar,.schedule-toolbar){flex-wrap: wrap;gap: var(--msa-space-2) var(--msa-space-4) !important;padding: 0 !important;border: 0 !important;border-radius: 0 !important;background: transparent !important;box-shadow: none !important}html.msa.msa-on-native .msa-native-body .overview-shell .topbar-actions{flex-wrap: wrap;justify-content: flex-start;gap: var(--msa-space-2)}html.msa.msa-on-native .msa-native-body .schedule-toolbar .legend{flex-wrap: wrap;gap: var(--msa-space-1) var(--msa-space-3);color: var(--msa-ink-3);font: var(--msa-type-caption);white-space: nowrap}html.msa.msa-on-native .msa-native-body .schedule-grid{height: auto !important;max-height: calc(100vh - 2 * var(--msa-space-4)) !important;border-radius: var(--msa-radius-s)}html.msa.msa-on-native .msa-native-body .el-card.content-card{min-height: 0 !important}html.msa .msa-rooms{display: flex;flex-direction: column;gap: var(--msa-space-3);color: var(--msa-ink);font: var(--msa-type-body)}html.msa .msa-rooms .msa-status{margin: 0}html.msa .msa-rooms__bar{display: flex;flex-wrap: wrap;align-items: center;justify-content: space-between;gap: var(--msa-space-2) var(--msa-space-4)}html.msa .msa-rooms__body{display: flex;flex-direction: column;gap: var(--msa-space-3)}html.msa .msa-rooms__body[hidden]{display: none}html.msa .msa-rooms__weeks[hidden]{display: none}html.msa .msa-rooms__weeks{display: flex;align-items: center;gap: var(--msa-space-2)}html.msa .msa-rooms__modes{display: flex;flex-wrap: wrap;align-items: center;gap: var(--msa-space-1)}html.msa .msa-rooms__week{min-width: 136px;color: var(--msa-ink-2);font: var(--msa-type-body);font-variant-numeric: tabular-nums;text-align: center}html.msa .msa-rooms__modes .msa-switch__trigger{margin: 0}html.msa .msa-rooms__modes .msa-switch.is-active .msa-switch__trigger{background: var(--msa-brand-soft);color: var(--msa-brand);font-weight: 500}html.msa .msa-rooms__modes .msa-popover{top: 100%;right: auto;left: 0;max-height: min(420px,60vh);overflow-y: auto}html.msa .msa-rooms__step{width: 32px;height: 32px;padding: 0;border: 1px solid var(--msa-line);border-radius: var(--msa-radius-s);background: var(--msa-surface);color: var(--msa-ink-2);font: 16px/1 var(--msa-font);cursor: pointer}html.msa .msa-rooms__step:hover:not(:disabled){border-color: var(--msa-brand-line);color: var(--msa-brand)}html.msa .msa-rooms__step:disabled{opacity: .4;cursor: default}html.msa .msa-rooms__scroll{container-type: inline-size;overflow-x: auto;overflow-y: hidden;border: 1px solid var(--msa-line);border-radius: var(--msa-radius-s)}html.msa .msa-rooms__legend{display: flex;flex-wrap: wrap;align-items: center;gap: var(--msa-space-1) var(--msa-space-3);font: var(--msa-type-caption)}html.msa .msa-rooms__legend>span{display: inline-flex;gap: var(--msa-space-1);align-items: center;white-space: nowrap}html.msa .msa-rooms__legend>span::before{width: 10px;height: 10px;border: 1px solid var(--msa-line);border-radius: var(--msa-space-1);background: var(--msa-surface);content: ''}html.msa .msa-rooms__legend .msa-rooms__legend-busy::before{border-color: var(--msa-brand-line);background: var(--msa-brand-soft)}html.msa .msa-rooms__legend .msa-rooms__legend-off::before{background: var(--msa-surface-muted)}html.msa .msa-rooms__legend .msa-rooms__legend-picked::before{border-color: var(--msa-brand);background: var(--msa-brand)}html.msa .msa-rooms__hint{margin: 0;color: var(--msa-ink-3);font: var(--msa-type-caption)}html.msa .msa-rooms__code{color: var(--msa-ink);font: var(--msa-type-body-strong);font-variant-numeric: tabular-nums}html.msa .msa-daygrid{display: grid;--msa-fit: max(7,var(--msa-cols));--msa-room-col: max(80px,min(calc((100cqw - 96px) / var(--msa-fit)),calc(100cqw / (var(--msa-fit) + 1))));grid-template-columns: max(96px,var(--msa-room-col)) repeat(var(--msa-cols),var(--msa-room-col));grid-template-rows: auto repeat(var(--msa-rows),18px);width: max-content;min-width: 100%;font: var(--msa-type-caption)}html.msa .msa-daygrid>*{box-sizing: border-box;min-width: 0}html.msa .msa-daygrid__corner,html.msa .msa-daygrid__head{position: sticky;top: 0;z-index: 3;padding: 6px var(--msa-space-1);border-bottom: 1px solid var(--msa-line);background: var(--msa-surface-muted);color: var(--msa-ink-2);font-weight: 600;text-align: center}html.msa .msa-daygrid__corner{left: 0;z-index: 4;display: flex;align-items: center;justify-content: center;color: var(--msa-ink);font: var(--msa-type-body-strong)}html.msa .msa-daygrid__head{display: flex;flex-direction: column;align-items: center;justify-content: center;border-left: 1px solid var(--msa-line-soft);white-space: nowrap}html.msa .msa-daygrid__head.is-current{background: var(--msa-brand-soft)}html.msa .msa-daygrid__head.is-current .msa-rooms__code{color: var(--msa-brand)}html.msa .msa-daygrid__heading-note{max-width: 100%;overflow: hidden;color: var(--msa-ink-3);font-weight: 400;text-overflow: ellipsis}html.msa .msa-daygrid__hour{position: sticky;left: 0;z-index: 2;display: flex;align-items: center;justify-content: center;padding: 0;border-bottom: 1px solid var(--msa-line-soft);background: var(--msa-surface);color: var(--msa-ink-2);font-variant-numeric: tabular-nums;white-space: nowrap}html.msa .msa-daygrid__free{padding: 0;border: 0;border-bottom: 1px solid var(--msa-line-soft);border-left: 1px solid var(--msa-line-soft);border-radius: 0;background: var(--msa-surface);color: var(--msa-ink-2);font: var(--msa-type-caption);cursor: pointer;transition: background var(--msa-ease)}html.msa .msa-daygrid__free:hover{background: var(--msa-brand-soft)}html.msa .msa-daygrid__cell{border-bottom: 1px solid var(--msa-line-soft);border-left: 1px solid var(--msa-line-soft);background: var(--msa-surface)}html.msa .msa-daygrid__free:focus-visible{position: relative;z-index: 1;outline: 2px solid var(--msa-brand);outline-offset: -2px}html.msa .msa-daygrid__off{display: flex;align-items: center;justify-content: center;padding: 0 var(--msa-space-1);overflow: hidden;border-bottom: 1px solid var(--msa-line-soft);border-left: 1px solid var(--msa-line-soft);background: var(--msa-surface-muted);color: var(--msa-ink-3);text-overflow: ellipsis;white-space: nowrap}html.msa .msa-daygrid__busy{z-index: 1;display: flex;flex-direction: column;align-items: center;justify-content: center;margin: 2px 3px 3px 4px;padding: 0 var(--msa-space-2);overflow: hidden;border: 1px solid var(--msa-brand-line);border-radius: var(--msa-radius-s);background: var(--msa-brand-soft);color: var(--msa-brand);font: var(--msa-type-caption);line-height: 16px;text-align: center;white-space: nowrap}html.msa .msa-daygrid__busy>*{max-width: 100%;overflow: hidden;text-overflow: ellipsis}html.msa .msa-daygrid__busy>strong{font-weight: 500}html.msa .msa-daygrid__busy>span{color: var(--msa-ink-2)}html.msa .msa-daygrid__busy--picked{border-color: var(--msa-brand);background: var(--msa-brand);color: var(--msa-on-brand);font-weight: 500;pointer-events: none}html.msa.msa-on-native .msa-native-body .quick-book-page>.el-card{border: 0 !important;background: transparent !important;box-shadow: none !important}html.msa.msa-on-native .msa-native-body .quick-book-page>.el-card>.el-card__body{padding: 0 !important}html.msa.msa-on-native .msa-native-body .quick-book-page .msa-rooms{margin-bottom: var(--msa-space-3)}html.msa.msa-on-native .msa-native-body .quick-book-page .booking-main-grid{display: block !important;width: auto !important;margin: 0 !important}html.msa.msa-on-native .msa-native-body .quick-book-page .booking-main-grid>.el-col{display: block;flex: none !important;width: 100% !important;max-width: 100% !important;padding: 0 !important}html.msa.msa-on-native .msa-native-body .quick-book-page .booking-main-grid>.el-col.msa-x-rooms,html.msa.msa-on-native .msa-native-body .quick-book-page .booking-main-grid>.booking-schedule-column{display: none !important}html.msa.msa-on-native .msa-native-body .quick-book-form .el-form-item{margin-bottom: var(--msa-space-4)}html.msa.msa-on-native .msa-native-body .quick-book-form .el-form-item__label{height: auto;margin-bottom: var(--msa-space-1) !important;padding: 0 !important;color: var(--msa-ink) !important;font: var(--msa-type-body) !important}html.msa.msa-on-native .msa-native-body .quick-book-form :is(.el-input__inner,.el-textarea__inner){color: var(--msa-ink);font: var(--msa-type-body) !important}html.msa.msa-on-native .msa-native-body .quick-book-form .el-input__wrapper{box-sizing: border-box;min-height: var(--msa-control)}html.msa.msa-on-native .msa-native-body .quick-book-form .el-form-item__error{position: static;padding-top: 2px;font: var(--msa-type-caption) !important}html.msa.msa-on-native .msa-native-body .quick-book-form .el-input__count{font: var(--msa-type-caption) !important}html.msa.msa-on-native .msa-native-body .quick-book-form .el-form-item__content>.el-button{height: var(--msa-control) !important;padding: 0 var(--msa-space-4) !important;font: var(--msa-type-body-strong) !important}html.msa.msa-on-native .msa-native-body .quick-book-form .el-form-item__content>div[style*=\"border\"]{position: relative;box-sizing: border-box;display: flex !important;flex-direction: row !important;flex-wrap: wrap;align-items: center !important;justify-content: flex-start !important;gap: var(--msa-space-1) 6px;min-height: var(--msa-control);padding: 3px var(--msa-space-1) !important;border: 1px solid var(--msa-line) !important;border-radius: var(--msa-radius-s) !important;background: var(--msa-surface) !important;cursor: pointer;transition: border-color var(--msa-ease),box-shadow var(--msa-ease)}html.msa.msa-on-native .msa-native-body .quick-book-form .el-form-item__content>div[style*=\"border\"]:hover{border-color: var(--msa-ink-3) !important}html.msa.msa-on-native .msa-native-body .quick-book-form .el-form-item__content>div[style*=\"border\"]:focus-within{border-color: var(--msa-brand) !important;box-shadow: 0 0 0 3px color-mix(in srgb,var(--msa-brand) 14%,transparent)}html.msa.msa-on-native .msa-native-body .quick-book-form .el-form-item__content>div[style*=\"border\"]>div:not(.attendee-tags){display: contents !important}html.msa.msa-on-native .msa-native-body .quick-book-form .el-form-item__content>div[style*=\"border\"] span[style]{margin-left: 7px;color: var(--msa-ink-3) !important;font: var(--msa-type-body) !important}html.msa.msa-on-native .msa-native-body .quick-book-form .attendee-tags{display: contents}html.msa.msa-on-native .msa-native-body .quick-book-form .attendee-tags .el-tag{position: relative;z-index: 1;order: -1;height: 28px;margin: 0 !important;padding: 0 var(--msa-space-2);border: 0 !important;border-radius: 6px !important;background: var(--msa-brand-soft) !important;color: var(--msa-brand) !important;font: var(--msa-type-body);cursor: default}html.msa.msa-on-native .msa-native-body .quick-book-form .msa-plus span[style]{display: none !important}html.msa.msa-on-native .msa-native-body .quick-book-form .capacity-info{display: none !important}html.msa.msa-on-native .msa-native-body .quick-book-form .attendee-tags .el-tag__content>span:first-child{display: none}html.msa.msa-on-native .msa-native-body .quick-book-form .attendee-tags .el-tag__close{margin-left: var(--msa-space-1);color: var(--msa-brand) !important;cursor: pointer}html.msa.msa-on-native .msa-native-body .quick-book-form .attendee-tags .el-tag__close:hover{background: var(--msa-brand) !important;color: var(--msa-on-brand) !important}html.msa.msa-on-native .msa-native-body .quick-book-form .msa-plus{position: static;order: 2;flex: none;width: 28px !important;height: 28px !important;margin: 0 0 0 auto !important;padding: 0 !important;border: 0 !important;background: transparent !important;box-shadow: none !important;color: var(--msa-ink-3) !important}html.msa.msa-on-native .msa-native-body .quick-book-form .msa-plus::after{content: '';position: absolute;inset: 0;border-radius: inherit}html.msa.msa-on-native .msa-native-body .quick-book-form .el-form-item__content>div[style*=\"border\"]:hover .msa-plus{color: var(--msa-brand) !important}html.msa.msa-on-native .msa-native-body .quick-book-form .msa-plus:focus-visible{outline: 0}html.msa.msa-on-native .msa-native-body .quick-book-form .msa-plus>span{display: inline-flex;align-items: center;justify-content: center;font-size: 0 !important}html.msa.msa-on-native .msa-native-body .quick-book-form .msa-plus .el-icon{margin: 0 !important;font-size: 16px !important}@media (min-width: 1100px){html.msa.msa-on-native .msa-native-body .quick-book-page{display: grid !important;grid-template-columns: minmax(0,1fr) 320px;column-gap: 20px;align-items: start}html.msa.msa-on-native .msa-native-body .quick-book-page>.msa-rooms{display: contents}html.msa.msa-on-native .msa-native-body .quick-book-page>.msa-rooms>:is(.msa-rooms__bar,.msa-status){grid-column: 1 / -1;margin-bottom: var(--msa-space-3) !important}html.msa.msa-on-native .msa-native-body .quick-book-page>.msa-rooms>.msa-rooms__body{grid-column: 1;min-width: 0}html.msa.msa-on-native .msa-native-body .quick-book-page>.el-card{position: sticky;top: var(--msa-space-4);grid-column: 2}html.msa.msa-on-native .msa-native-body .quick-book-page .quick-book-form{grid-template-columns: minmax(0,1fr);margin-top: 0 !important}html.msa.msa-on-native .msa-native-body .quick-book-page .quick-book-form>:is(.el-form-item:first-child,.el-row){grid-column: 1 / -1}html.msa.msa-on-native .msa-native-body .quick-book-page .quick-book-form>.el-row{margin-bottom: 0 !important}html.msa.msa-on-native .msa-native-body .quick-book-page .quick-book-form .el-textarea__inner{min-height: 132px !important}}html.msa .el-overlay-dialog:is([aria-label*=\"选择参会人\"],[aria-label*=\"选择使用人\"]) .el-dialog{--el-dialog-width: min(880px,calc(100vw - 32px)) !important;width: min(880px,calc(100vw - 32px)) !important;padding: 0 !important}html.msa .el-overlay-dialog:is([aria-label*=\"选择参会人\"],[aria-label*=\"选择使用人\"]) .el-dialog__header{margin: 0;padding: 14px 20px !important;border-bottom: 1px solid var(--msa-line-soft)}html.msa .el-overlay-dialog:is([aria-label*=\"选择参会人\"],[aria-label*=\"选择使用人\"]) .el-dialog__title{font: var(--msa-type-title) !important}html.msa .el-overlay-dialog:is([aria-label*=\"选择参会人\"],[aria-label*=\"选择使用人\"]) .el-dialog__headerbtn{top: 6px;right: 8px}html.msa .el-overlay-dialog:is([aria-label*=\"选择参会人\"],[aria-label*=\"选择使用人\"]) .el-dialog__body{padding: var(--msa-space-4) 20px !important;color: var(--msa-ink);font: var(--msa-type-body)}html.msa .el-overlay-dialog:is([aria-label*=\"选择参会人\"],[aria-label*=\"选择使用人\"]) .el-dialog__footer{padding: var(--msa-space-3) 20px !important;border-top: 1px solid var(--msa-line-soft)}html.msa .el-overlay-dialog:is([aria-label*=\"选择参会人\"],[aria-label*=\"选择使用人\"]) .el-dialog__body>div:first-child{margin: 0 0 var(--msa-space-3) !important;padding: 0 !important;border-radius: 0 !important;background: transparent !important}html.msa .el-overlay-dialog:is([aria-label*=\"选择参会人\"],[aria-label*=\"选择使用人\"]) .el-dialog__body>div:first-child>div{gap: var(--msa-space-2) var(--msa-space-4) !important;align-items: flex-end !important}html.msa .el-overlay-dialog:is([aria-label*=\"选择参会人\"],[aria-label*=\"选择使用人\"]) .el-dialog__body>div:first-child>div>div>div:first-child{margin-bottom: 2px !important;color: var(--msa-ink-2) !important;font: var(--msa-type-caption) !important}html.msa .el-overlay-dialog:is([aria-label*=\"选择参会人\"],[aria-label*=\"选择使用人\"]) .el-dialog__body>div:first-child>div>div>div[style*=\"font-size: 16px\"]{display: flex;align-items: center;height: var(--msa-control);color: var(--msa-brand) !important;font: var(--msa-type-body-strong) !important}html.msa .el-overlay-dialog:is([aria-label*=\"选择参会人\"],[aria-label*=\"选择使用人\"]) .el-select__wrapper{min-height: var(--msa-control) !important;font: var(--msa-type-body)}html.msa .el-overlay-dialog:is([aria-label*=\"选择参会人\"],[aria-label*=\"选择使用人\"]) .el-dialog__body>div:nth-child(2){gap: var(--msa-space-4) !important;height: min(440px,calc(100vh - 320px)) !important;min-height: 240px}html.msa .el-overlay-dialog:is([aria-label*=\"选择参会人\"],[aria-label*=\"选择使用人\"]) .el-dialog__body>div:nth-child(2)>div{min-width: 0;border: 1px solid var(--msa-line) !important;border-radius: var(--msa-radius-s) !important;background: var(--msa-surface) !important}html.msa .el-overlay-dialog:is([aria-label*=\"选择参会人\"],[aria-label*=\"选择使用人\"]) .el-dialog__body>div:nth-child(2)>div>div:first-child{padding: 10px var(--msa-space-3) !important;border-bottom: 1px solid var(--msa-line-soft) !important;background: var(--msa-surface-muted) !important;color: var(--msa-ink) !important;font: var(--msa-type-body-strong) !important}html.msa .el-overlay-dialog:is([aria-label*=\"选择参会人\"],[aria-label*=\"选择使用人\"]) .el-dialog__body>div:nth-child(2)>div>div:first-child>div[style*=\"font-size: 12px\"]{margin-top: var(--msa-space-1) !important;color: var(--msa-ink-3) !important;font: var(--msa-type-caption) !important}html.msa .el-overlay-dialog:is([aria-label*=\"选择参会人\"],[aria-label*=\"选择使用人\"]) .el-dialog__body .el-input--small .el-input__wrapper{min-height: 32px}html.msa .el-overlay-dialog:is([aria-label*=\"选择参会人\"],[aria-label*=\"选择使用人\"]) .el-dialog__body .el-input--small .el-input__inner{font: var(--msa-type-body)}html.msa .el-overlay-dialog:is([aria-label*=\"选择参会人\"],[aria-label*=\"选择使用人\"]) .el-dialog__body>div:nth-child(2)>div>div:nth-child(2)>div{padding: 0 !important}html.msa .el-overlay-dialog:is([aria-label*=\"选择参会人\"],[aria-label*=\"选择使用人\"]) .el-dialog__body>div:nth-child(2)>div>div:nth-child(2)>div>div[style*=\"padding: 12px\"]{padding: var(--msa-space-2) var(--msa-space-3) !important;border-bottom: 1px solid var(--msa-line-soft) !important}html.msa .el-overlay-dialog:is([aria-label*=\"选择参会人\"],[aria-label*=\"选择使用人\"]) .el-dialog__body>div:nth-child(2)>div>div:nth-child(2)>div>div[style*=\"cursor: pointer\"]:hover{background: var(--msa-brand-soft) !important}html.msa .el-overlay-dialog:is([aria-label*=\"选择参会人\"],[aria-label*=\"选择使用人\"]) .el-dialog__body div[style*=\"font-weight: 500\"][style*=\"ellipsis\"]{color: var(--msa-ink) !important;font: var(--msa-type-body-strong) !important}html.msa .el-overlay-dialog:is([aria-label*=\"选择参会人\"],[aria-label*=\"选择使用人\"]) .el-dialog__body div[style*=\"font-size: 12px\"][style*=\"ellipsis\"]{color: var(--msa-ink-3) !important;font: var(--msa-type-caption) !important;font-variant-numeric: tabular-nums}html.msa .el-overlay-dialog:is([aria-label*=\"选择参会人\"],[aria-label*=\"选择使用人\"]) .el-dialog__body .el-tag{height: 20px;margin-left: 6px !important;padding: 0 6px;border: 0 !important;border-radius: var(--msa-space-1) !important;background: var(--msa-brand-soft) !important;color: var(--msa-brand) !important;font: var(--msa-type-caption)}html.msa .el-overlay-dialog:is([aria-label*=\"选择参会人\"],[aria-label*=\"选择使用人\"]) .el-dialog__body .el-button.is-text{padding: 2px 4px !important;background: none !important;color: var(--msa-brand) !important;font: var(--msa-type-body)}html.msa .el-overlay-dialog:is([aria-label*=\"选择参会人\"],[aria-label*=\"选择使用人\"]) .el-checkbox__input.is-checked .el-checkbox__inner{border-color: var(--msa-brand) !important;background: var(--msa-brand) !important}html.msa .el-overlay-dialog:is([aria-label*=\"选择参会人\"],[aria-label*=\"选择使用人\"]) .el-dialog__body>div:nth-child(2)>div>div:nth-child(3){justify-content: center !important;padding: var(--msa-space-2) !important;border-top: 1px solid var(--msa-line-soft) !important}html.msa .el-overlay-dialog:is([aria-label*=\"选择参会人\"],[aria-label*=\"选择使用人\"]) .el-pagination.el-pagination.el-pagination{display: none !important}html.msa .el-overlay-dialog:is([aria-label*=\"选择参会人\"],[aria-label*=\"选择使用人\"]) .msa-pager--plain{flex: 1;padding: 0;border-top: 0}html.msa .el-overlay-dialog:is([aria-label*=\"选择参会人\"],[aria-label*=\"选择使用人\"]) .el-dialog__body>div:nth-child(2)>div>div:nth-child(2):has(>div[style*=\"text-align: center\"]){display: flex;align-items: center;justify-content: center}html.msa .el-overlay-dialog:is([aria-label*=\"选择参会人\"],[aria-label*=\"选择使用人\"]) .el-dialog__body>div:nth-child(2)>div>div:nth-child(2)>div[style*=\"text-align: center\"]{padding: var(--msa-space-4) !important;color: var(--msa-ink-3) !important;font: var(--msa-type-body)}@media (max-width: 720px){html.msa .el-overlay-dialog:is([aria-label*=\"选择参会人\"],[aria-label*=\"选择使用人\"]) .el-dialog__body>div:nth-child(2){flex-direction: column !important;height: auto !important}html.msa .el-overlay-dialog:is([aria-label*=\"选择参会人\"],[aria-label*=\"选择使用人\"]) .el-dialog__body>div:nth-child(2)>div{flex: none !important;max-height: 60vh}html.msa .el-overlay-dialog:is([aria-label*=\"选择参会人\"],[aria-label*=\"选择使用人\"]) .el-dialog__body>div:nth-child(2)>div>div:nth-child(2){min-height: 180px}}html.msa.msa-on-native .msa-native-body .quick-book-form{display: grid;grid-template-columns: repeat(2,minmax(0,1fr));gap: 0 20px;margin: var(--msa-space-4) 0 0 !important;padding: 0 !important;border: 0 !important;border-radius: 0 !important;background: transparent !important;box-shadow: none !important}html.msa.msa-on-native .msa-native-body .quick-book-form>.el-form-item:last-child{margin-bottom: 0}html.msa.msa-on-native .msa-native-body .quick-book-form>*{grid-column: 1 / -1}html.msa.msa-on-native .msa-native-body .quick-book-form>.el-form-item:first-child{grid-column: 1}html.msa.msa-on-native .msa-native-body .quick-book-form>.el-row{grid-column: 2;margin: 0 !important}html.msa.msa-on-native .msa-native-body .quick-book-form>.el-row>.el-col{flex: 1 1 0;max-width: 100%;padding: 0 !important}html.msa.msa-on-native .msa-native-body .quick-book-form .el-form-item__label{color: var(--msa-ink-2);font: var(--msa-type-caption)}@media (max-width: 720px){html.msa.msa-on-native .msa-native-body .quick-book-form>:is(.el-form-item:first-child,.el-row){grid-column: 1 / -1}}html.msa.msa-on-native .msa-native-body :is(.directory-system,.directory-content,.person-list-container){display: block !important;height: auto !important;min-height: 0 !important;padding: 0 !important;overflow: visible !important;background: transparent !important}html.msa.msa-on-native .msa-native-body .directory-system .search-card{margin: 0 0 var(--msa-space-3) !important}html.msa.msa-on-native .msa-native-body .directory-system .search-card .el-row{display: flex !important;flex-wrap: wrap;align-items: center;gap: var(--msa-space-2);margin: 0 !important}html.msa.msa-on-native .msa-native-body .directory-system .search-card .el-row>.el-col{flex: none !important;width: auto !important;max-width: none !important;margin: 0 !important;padding: 0 !important;text-align: left !important}html.msa.msa-on-native .msa-native-body .directory-system .search-card .el-row>.el-col:nth-child(1){flex: 1 1 220px !important}html.msa.msa-on-native .msa-native-body .directory-system .search-card .el-row>.el-col:nth-child(2){flex: 0 1 220px !important;min-width: 140px}html.msa.msa-on-native .msa-native-body .directory-system .search-card .el-row>.el-col:nth-child(n+3){display: none !important}html.msa.msa-on-native .msa-native-body .directory-system .search-card :is(.el-input,.el-select){width: 100% !important}html.msa.msa-on-native .msa-native-body .directory-system .search-card :is(.el-input__wrapper,.el-select__wrapper){box-sizing: border-box;min-height: var(--msa-control) !important}html.msa.msa-on-native .msa-native-body .directory-system .search-card .el-button{height: var(--msa-control) !important;margin: 0 !important;padding: 0 var(--msa-space-4) !important}@media (max-width: 520px){html.msa.msa-on-native .msa-native-body .directory-system .search-card .el-row>.el-col:nth-child(1){flex: 1 1 100% !important}html.msa.msa-on-native .msa-native-body .directory-system .search-card .el-row>.el-col:nth-child(2){flex: 1 1 120px !important}}html.msa .msa-dir{display: flex;flex-direction: column;gap: var(--msa-space-3)}html.msa .msa-dir .msa-status{margin: 0}html.msa .msa-dir .msa-pager{padding: var(--msa-space-1) 0 0;border-top: 0}html.msa .msa-table-wrap{overflow-x: auto;border: 1px solid var(--msa-line);border-radius: var(--msa-radius-s)}html.msa .msa-table{width: 100%;min-width: 560px;table-layout: fixed;border-collapse: collapse;color: var(--msa-ink);font: var(--msa-type-body)}html.msa .msa-table th{padding: 9px var(--msa-space-3);border-bottom: 1px solid var(--msa-line);background: var(--msa-surface-muted);color: var(--msa-ink-2);font: var(--msa-type-caption);font-weight: 600;text-align: left;white-space: nowrap}html.msa .msa-table td{padding: 10px var(--msa-space-3);border-bottom: 1px solid var(--msa-line-soft);overflow: hidden;text-overflow: ellipsis;white-space: nowrap}html.msa .msa-table tbody tr:last-child td{border-bottom: 0}html.msa .msa-table tbody tr:hover{background: var(--msa-brand-soft)}html.msa .msa-table td:first-child{font-weight: 500;white-space: nowrap}html.msa .msa-table__sort{padding: 0;border: 0;background: none;color: inherit;font: inherit;cursor: pointer}html.msa .msa-table__sort:hover{color: var(--msa-brand)}html.msa .msa-table__mail{color: var(--msa-brand);text-decoration: none;white-space: nowrap}html.msa .msa-table__mail:hover{text-decoration: underline;text-underline-offset: 3px}html.msa.msa-on-native .msa-native-body .my-related-activity-rooms>.page-header{display: none !important}html.msa.msa-on-native :is(.msa-native,.msa-native-body) :is(.el-pagination,.pagination,.pagination-wrapper,.pagination-container,.activity-pagination){display: flex !important;flex-wrap: wrap;align-items: center !important;justify-content: center !important;gap: var(--msa-space-2) var(--msa-space-4);margin: var(--msa-space-4) auto 0 !important;padding: 0 !important;border: 0 !important;background: transparent !important;box-shadow: none !important}html.msa.msa-on-native :is(.msa-native,.msa-native-body) :is(.pagination,.pagination-wrapper,.pagination-container,.activity-pagination) .el-pagination{margin: 0 !important}html.msa.msa-on-native .full-calendar-container>.calendar-header{display: none !important}html.msa.msa-on-native .full-calendar-container>.calendar-main{padding: 20px !important}html.msa.msa-on-native #app>.page-header.msa-native-body{display: none !important}html.msa.msa-on-native .me-page.msa-native-body>.me-layout{display: block !important;margin: 0 !important;padding: 0 !important}html.msa.msa-on-native .me-page .me-sidebar{position: static !important;box-sizing: border-box;display: block !important;width: auto !important;height: auto !important;min-height: 0 !important;max-height: none !important;overflow: visible !important;margin: 0 !important;padding: 20px !important;border: 0 !important;border-bottom: 1px solid var(--msa-line-soft) !important;border-radius: 0 !important;background: transparent !important;box-shadow: none !important}html.msa.msa-on-native .me-page .profile-card{display: grid !important;grid-template-columns: 56px auto minmax(0,1fr);align-items: center;gap: var(--msa-space-1) var(--msa-space-3);margin: 0 !important;padding: 0 !important;border: 0 !important;background: transparent !important;box-shadow: none !important;text-align: left !important}html.msa.msa-on-native .me-page .avatar-circle{grid-row: 1 / span 2;width: 56px !important;height: 56px !important;margin: 0 !important;border-width: 1px !important;box-shadow: none !important}html.msa.msa-on-native .me-page .avatar-circle img{width: 100%;height: 100%;object-fit: cover}html.msa.msa-on-native .me-page .profile-card-name{margin: 0 !important;color: var(--msa-ink) !important;font: var(--msa-type-heading) !important}html.msa.msa-on-native .me-page .profile-card-tag{justify-self: start;margin: 0 !important}html.msa.msa-on-native .me-page .profile-info-list{grid-column: 2 / -1;display: flex !important;flex-direction: row !important;flex-wrap: wrap;width: auto !important;gap: 0 var(--msa-space-5);margin: 0 !important;padding: 0 !important;border: 0 !important}html.msa.msa-on-native .me-page .pi-row{display: flex !important;flex: none;align-items: baseline;justify-content: flex-start !important;width: auto !important;gap: var(--msa-space-2);margin: 0 !important;padding: 0 !important;border: 0 !important}html.msa.msa-on-native .me-page .pi-label{color: var(--msa-ink-3) !important;font: var(--msa-type-caption) !important}html.msa.msa-on-native .me-page .pi-label .el-icon{display: none}html.msa.msa-on-native .me-page .pi-value{max-width: none !important;overflow: visible !important;white-space: nowrap;color: var(--msa-ink) !important;font: var(--msa-type-body) !important;font-variant-numeric: tabular-nums}html.msa.msa-on-native .me-page.msa-native-body{display: block !important}html.msa.msa-on-native .me-page :is(.me-layout,.me-main,.me-card,.me-tabs){height: auto !important;min-height: 0 !important;max-height: none !important;overflow: visible !important}html.msa.msa-on-native .me-page .me-main{margin: 0 !important;padding: var(--msa-space-2) 20px 20px !important;background: transparent !important}html.msa.msa-on-native .me-page :is(.me-card,.me-tabs){margin: 0 !important;padding: 0 !important;border: 0 !important;background: transparent !important;box-shadow: none !important}html.msa.msa-on-native .me-page .me-tabs>.el-tabs__header{margin: 0 0 var(--msa-space-4) !important;padding: 0 !important;background: transparent !important}html.msa.msa-on-native .me-page .me-tabs .el-tabs__item{height: 44px;padding: 0 var(--msa-space-4) !important;color: var(--msa-ink-2);font: var(--msa-type-body)}html.msa.msa-on-native .me-page .me-tabs .el-tabs__item:first-child{padding-left: 0 !important}html.msa.msa-on-native .me-page .me-tabs .el-tabs__item.is-active{color: var(--msa-brand)}html.msa.msa-on-native .me-page .me-tabs .el-tabs__active-bar{background: var(--msa-brand)}html.msa.msa-on-native .me-page .me-tabs :is(.el-tabs__content,.el-tab-pane){margin: 0 !important;padding: 0 !important}html.msa.msa-on-native .me-page :is(.basic-action-bar,.tab-action-bar){display: flex !important;align-items: center;gap: var(--msa-space-3);margin: 0 0 var(--msa-space-4) !important;padding: 0 !important}html.msa.msa-on-native .me-page :is(.basic-action-bar,.tab-action-bar) .el-alert{flex: 1;margin: 0 !important}html.msa.msa-on-native .me-page .el-alert{padding: var(--msa-space-2) var(--msa-space-3) !important;border: 0 !important;border-radius: var(--msa-radius-s) !important;background: var(--msa-surface-muted) !important}html.msa.msa-on-native .me-page .el-alert__description{margin: 0 !important;color: var(--msa-ink-2) !important;font: var(--msa-type-caption) !important}html.msa.msa-on-native .me-page .info-group{margin: 0 0 var(--msa-space-5) !important;padding: 0 !important;border: 0 !important;background: transparent !important;box-shadow: none !important}html.msa.msa-on-native .me-page .info-group:last-child{margin-bottom: 0 !important}html.msa.msa-on-native .me-page .info-group-title{display: flex;align-items: center;margin: 0 0 var(--msa-space-3) !important;padding: 0 0 var(--msa-space-2) !important;border: 0 !important;border-bottom: 1px solid var(--msa-line-soft) !important;background: transparent !important;color: var(--msa-ink) !important;font: var(--msa-type-title) !important}html.msa.msa-on-native .me-page .info-group-title .title-bar{display: none !important}html.msa.msa-on-native .me-page .info-group .el-row{margin: 0 !important;padding: 0 !important;row-gap: var(--msa-space-3)}html.msa.msa-on-native .me-page .info-group .el-row>.el-col{padding: 0 var(--msa-space-4) 0 0 !important}html.msa.msa-on-native .me-page .field-item{display: block !important;margin: 0 !important;padding: 0 !important;border: 0 !important;background: transparent !important}html.msa.msa-on-native .me-page .field-label{margin: 0 0 2px !important;color: var(--msa-ink-3) !important;font: var(--msa-type-caption) !important}html.msa.msa-on-native .me-page .field-value{color: var(--msa-ink) !important;font: var(--msa-type-body) !important;overflow-wrap: anywhere}@media (min-width: 960px){html.msa.msa-on-native .me-page .info-group .el-row>.el-col-12{flex: 0 0 33.3333% !important;max-width: 33.3333% !important}}@media (max-width: 520px){html.msa.msa-on-native .me-page .info-group .el-row>.el-col-12{flex: 0 0 100% !important;max-width: 100% !important}html.msa.msa-on-native .me-page :is(.basic-action-bar,.tab-action-bar){flex-direction: column;align-items: stretch}html.msa.msa-on-native .me-page .profile-card{grid-template-columns: 56px minmax(0,1fr)}html.msa.msa-on-native .me-page .profile-card-tag{grid-column: 2}html.msa.msa-on-native .me-page .profile-info-list{grid-column: 1 / -1}}@media (max-width: 720px){html.msa.msa-on-native .msa-native-body .schedule-grid :is(.room-head,.room-cell){position: static !important}html.msa.msa-on-native .msa-native-body>:is(.main-content,.shell-body)>:is(.content-wrapper,.main-content){padding: var(--msa-space-4) !important}}html.msa.msa-on-native .msa-native-body .todo-list-page{display: block !important;height: auto !important;min-height: 0 !important;padding: 0 !important;background: transparent !important}html.msa.msa-on-native .msa-native-body .todo-list-page .action-bar{margin: 0 0 var(--msa-space-2) !important;border: 0 !important;border-radius: 0 !important;background: transparent !important;box-shadow: none !important}html.msa.msa-on-native .msa-native-body .todo-list-page .action-bar>.el-card__body{padding: 0 !important}html.msa.msa-on-native .msa-native-body .todo-list-page .action-bar .actions{display: flex !important;flex-wrap: wrap;align-items: center;justify-content: flex-start;gap: var(--msa-space-2)}html.msa.msa-on-native .msa-native-body .todo-list-page .action-bar .left-actions{display: flex !important;flex: 1 1 320px;align-items: center;gap: var(--msa-space-2);min-width: 0;margin: 0 !important}html.msa.msa-on-native .msa-native-body .todo-list-page .action-bar .left-actions>.el-input{flex: 1 1 200px;width: auto !important;min-width: 0}html.msa.msa-on-native .msa-native-body .todo-list-page .action-bar .left-actions>.el-select{flex: 0 1 160px;width: auto !important;min-width: 110px}html.msa.msa-on-native .msa-native-body .todo-list-page .action-bar .left-actions>.el-button{display: none !important}html.msa.msa-on-native .msa-native-body .todo-list-page .action-bar .right-actions{display: flex !important;flex: none;align-items: center;gap: var(--msa-space-2);margin: 0 !important}html.msa.msa-on-native .msa-native-body .todo-list-page .action-bar :is(.el-input__wrapper,.el-select__wrapper){box-sizing: border-box;min-height: var(--msa-control) !important;font: var(--msa-type-body)}html.msa.msa-on-native .msa-native-body .todo-list-page .action-bar .el-button{height: var(--msa-control) !important;margin: 0 !important;padding: 0 var(--msa-space-4) !important;font: var(--msa-type-body) !important}html.msa .msa-todopage .msa-status{margin: 0;padding: var(--msa-space-5) 0;text-align: center}html.msa .msa-todopage .msa-pager{padding-bottom: 0}html.msa .msa-todopage__stats{margin: 0;padding: var(--msa-space-3) 0 0;border-top: 1px solid var(--msa-line-soft);color: var(--msa-ink-3);font: var(--msa-type-caption);font-variant-numeric: tabular-nums}html.msa .msa-todopage .msa-pager + .msa-todopage__stats{border-top: 0;padding-top: var(--msa-space-2);text-align: center}html.msa .msa-todopage .msa-todo{flex-wrap: nowrap;align-items: center;gap: var(--msa-space-3)}html.msa .msa-todopage .msa-todo__main{flex: 1 1 0;gap: 2px}html.msa .msa-todopage .msa-todo .msa-link{margin-left: 0}html.msa .msa-todopage .msa-todo__desc{display: flex;flex-wrap: wrap;align-items: center;gap: var(--msa-space-1) var(--msa-space-2);font-variant-numeric: tabular-nums}html.msa .msa-todo__tick{position: relative;flex: none;box-sizing: border-box;width: 18px;height: 18px;min-width: 0;margin: 0;padding: 0;-webkit-appearance: none;appearance: none;border: 1.5px solid var(--msa-ink-3);border-radius: 50%;background: var(--msa-surface);cursor: pointer;transition: border-color var(--msa-ease),background var(--msa-ease)}html.msa .msa-todo__tick:hover:not(:disabled){border-color: var(--msa-brand)}html.msa .msa-todo__tick:disabled{opacity: .4;cursor: default}html.msa .msa-todo__tick.is-on{border-color: var(--msa-brand);background: var(--msa-brand)}html.msa .msa-todo__tick.is-on::after{content: '';position: absolute;top: 50%;left: 50%;box-sizing: border-box;width: 5px;height: 9px;border: solid var(--msa-on-brand);border-width: 0 1.5px 1.5px 0;transform: translate(-50%,-62%) rotate(45deg)}html.msa .msa-todo.is-done .msa-todo__title{color: var(--msa-ink-3);text-decoration: line-through}html.msa .msa-todo__mark{padding: 0 6px;border-radius: var(--msa-radius-s);background: var(--msa-surface-muted);color: var(--msa-ink-2);font: var(--msa-type-caption)}html.msa .msa-todo__mark.is-late{background: var(--msa-brand-soft);color: var(--msa-brand)}html.msa .msa-todo__actions{display: flex;flex: none;align-items: center;gap: var(--msa-space-3);margin-left: auto}html.msa .msa-link--quiet{color: var(--msa-ink-3)}html.msa .msa-link--quiet:hover{color: var(--msa-brand)}@media (max-width: 640px){html.msa.msa-on-native .msa-native-body .todo-list-page .action-bar .left-actions{flex-basis: 100%}html.msa .msa-todopage .msa-todo{flex-wrap: wrap}html.msa .msa-todopage .msa-todo__main{flex: 1 1 0}html.msa .msa-todopage .msa-todo__actions{flex-basis: 100%;justify-content: flex-end}}html.msa .el-overlay-dialog[aria-label*=\"待办事项\"] .el-dialog{--el-dialog-width: min(480px,calc(100vw - 32px)) !important;width: min(480px,calc(100vw - 32px)) !important;padding: 0 !important;border-radius: var(--msa-radius-m) !important;overflow: hidden}html.msa .el-overlay-dialog[aria-label*=\"待办事项\"] .el-dialog__header{margin: 0;padding: 14px 20px !important;border-bottom: 1px solid var(--msa-line-soft)}html.msa .el-overlay-dialog[aria-label*=\"待办事项\"] .el-dialog__title{color: var(--msa-ink);font: var(--msa-type-title) !important}html.msa .el-overlay-dialog[aria-label*=\"待办事项\"] .el-dialog__headerbtn{top: 6px;right: 8px}html.msa .el-overlay-dialog[aria-label*=\"待办事项\"] .el-dialog__body{padding: var(--msa-space-4) 20px var(--msa-space-1) !important;color: var(--msa-ink);font: var(--msa-type-body)}html.msa .el-overlay-dialog[aria-label*=\"待办事项\"] .el-dialog__footer{padding: var(--msa-space-3) 20px !important;border-top: 1px solid var(--msa-line-soft)}html.msa .el-overlay-dialog[aria-label*=\"待办事项\"] .el-form-item{display: block !important;margin: 0 0 var(--msa-space-4) !important}html.msa .el-overlay-dialog[aria-label*=\"待办事项\"] .el-form-item__label{display: block !important;width: auto !important;height: auto !important;margin: 0 0 var(--msa-space-1) !important;padding: 0 !important;color: var(--msa-ink-2) !important;font: var(--msa-type-body) !important;text-align: left !important}html.msa .el-overlay-dialog[aria-label*=\"待办事项\"] .el-form-item__content{display: block !important;margin: 0 !important;line-height: normal !important}html.msa .el-overlay-dialog[aria-label*=\"待办事项\"] :is(.el-input,.el-date-editor,.el-textarea,.el-select){width: 100% !important}html.msa .el-overlay-dialog[aria-label*=\"待办事项\"] :is(.el-input__wrapper,.el-select__wrapper){box-sizing: border-box;min-height: var(--msa-control) !important}html.msa .el-overlay-dialog[aria-label*=\"待办事项\"] :is(.el-input__inner,.el-textarea__inner){font: var(--msa-type-body) !important}html.msa .el-overlay-dialog[aria-label*=\"待办事项\"] .el-textarea__inner{min-height: 88px !important}html.msa .el-overlay-dialog[aria-label*=\"待办事项\"] .el-form-item__content>.el-tag{height: 22px;padding: 0 6px;border: 0 !important;border-radius: var(--msa-radius-s);background: var(--msa-surface-muted) !important;color: var(--msa-ink-2) !important;font: var(--msa-type-caption)}html.msa .el-overlay-dialog[aria-label*=\"待办事项\"] .el-dialog__footer .el-button{height: var(--msa-control) !important;padding: 0 var(--msa-space-4) !important;font: var(--msa-type-body) !important}html.msa-old{-webkit-text-size-adjust: 100%;text-size-adjust: 100%}html.msa-old:not(.msa-old--ready) body{visibility: hidden}html.msa-old--rebuilt body{min-width: 0;margin: 0}html.msa-old--rebuilt body>:not(.msa-old__app){display: none !important}html.msa-old .msa-old__app{color: #333;font: 14px/1.6 \"Microsoft YaHei\",\"微软雅黑\",\"PingFang SC\",\"Hiragino Sans GB\",\"Heiti SC\",sans-serif}html.msa-old .msa-old__app a{color: inherit;text-decoration: none}html.msa-old .msa-old__inner{box-sizing: border-box;max-width: 1120px;margin: 0 auto;padding: 0 20px}html.msa-old .msa-old__top{background: #c5302e;color: #fff}html.msa-old .msa-old__top .msa-old__inner{display: flex;flex-wrap: wrap;align-items: center;justify-content: space-between;gap: 10px 24px;min-height: 110px;padding-top: 14px;padding-bottom: 14px}html.msa-old .msa-old__logo{display: flex;align-items: center;gap: 14px;min-width: 0}html.msa-old .msa-old__logo img{display: block;border: 0;filter: brightness(0) invert(1)}html.msa-old .msa-old__seal{flex: none;width: 70px;height: auto}html.msa-old .msa-old__name{width: 360px;max-width: 100%;height: auto;min-width: 0}html.msa-old .msa-old__links{display: flex;flex-wrap: wrap;font-size: 12px;line-height: 20px}html.msa-old .msa-old__links a:hover{text-decoration: underline}html.msa-old .msa-old__links a + a::before{content: '|';margin: 0 8px;opacity: .7}html.msa-old .msa-old__nav{background: #7d0d0d;box-shadow: 0 1px 4px rgb(0 0 0 / .3)}html.msa-old .msa-old__nav .msa-old__inner{display: flex;flex-wrap: wrap;padding: 0 10px}html.msa-old .msa-old__nav a{padding: 0 12px;color: #fff;font-size: 13px;line-height: 35px;white-space: nowrap}html.msa-old .msa-old__nav a:hover,html.msa-old .msa-old__nav a.is-current{background: #c5302e}html.msa-old .msa-old__main{box-sizing: border-box;display: grid;grid-template-columns: repeat(2,minmax(0,1fr));align-items: start;align-content: start;gap: 20px;max-width: 1120px;min-height: 50vh;margin: 20px auto;padding: 0 20px}html.msa-old .msa-old__main--side{grid-template-columns: 200px minmax(0,1fr)}html.msa-old .msa-old__main--side>:not(.msa-old__side){grid-column: 2}html.msa-old .msa-old__side{grid-column: 1;grid-row: 1 / span 4;display: flex;flex-direction: column;gap: 14px}html.msa-old .msa-old__side img{display: block;width: 200px;height: 134px;border: 0;object-fit: cover}@media (max-width: 1000px){html.msa-old .msa-old__main--side{grid-template-columns: minmax(0,1fr)}html.msa-old .msa-old__main--side>:not(.msa-old__side){grid-column: 1}html.msa-old .msa-old__side{display: none}}html.msa-old .msa-old__card{box-sizing: border-box;min-width: 0;padding: 0 20px 14px;border: 1px solid #000;border-radius: 15px;background: #fff}html.msa-old .msa-old__cardhead{display: flex;align-items: baseline;justify-content: space-between;gap: 12px;margin-bottom: 8px;padding: 12px 0 6px;border-bottom: 1px solid #a1a1a1}html.msa-old .msa-old__cardhead h2{margin: 0;padding: 0;border: 0;color: #555;font: 700 17px/24px \"Songti SC\",\"SimSun\",\"宋体\",serif}html.msa-old .msa-old__app :is(.msa-old__more,.msa-old__count){flex: none;color: #555;font-size: 12px}html.msa-old .msa-old__app .msa-old__more:hover{text-decoration: underline}html.msa-old .msa-old__app .msa-old__row{display: flex;align-items: baseline;gap: 14px;padding: 3px 0;color: #555;font-size: 13px;line-height: 21px}html.msa-old .msa-old__title{flex: 1;min-width: 0;overflow: hidden;text-overflow: ellipsis;white-space: nowrap}html.msa-old .msa-old__row:hover .msa-old__title{color: #900000;text-decoration: underline}html.msa-old .msa-old__date{flex: none;color: #8f0100;font-variant-numeric: tabular-nums}html.msa-old .msa-old__pager{display: flex;flex-wrap: wrap;align-items: center;justify-content: center;gap: 4px 12px;margin-top: 10px;padding-top: 10px;border-top: 1px solid #e3e3e3;color: #4a4a4a;font-size: 12px}html.msa-old .msa-old__app .msa-old__pager a{color: #c5302e}html.msa-old .msa-old__app .msa-old__pager a:hover{text-decoration: underline}html.msa-old .msa-old__off{color: #aaa}html.msa-old .msa-old__jump input{box-sizing: border-box;width: 46px;height: 22px;padding: 0 4px;border: 1px solid #a1a1a1;border-radius: 3px;color: #4a4a4a;font: inherit;text-align: center}html.msa-old .msa-old__article{padding: 6px 28px 24px}html.msa-old .msa-old__headline{margin: 20px 0 10px;padding: 0;border: 0;color: #900000;font-family: inherit;font-size: 22px;font-weight: 400;line-height: 1.4;text-align: center;overflow-wrap: anywhere}html.msa-old .msa-old__facts{display: flex;flex-wrap: wrap;justify-content: center;gap: 2px 14px;margin: 0;padding-bottom: 16px;border-bottom: 1px solid #a1a1a1;color: #900000;font-size: 12px}html.msa-old .msa-old__app .msa-old__facts a{color: #900000}html.msa-old .msa-old__app .msa-old__facts a:hover{text-decoration: underline}html.msa-old .msa-old__body{padding-top: 16px;color: #333;font-size: 15px;line-height: 1.8;overflow-wrap: anywhere;overflow-x: auto}html.msa-old .msa-old__body :is(img,video){max-width: 100%;height: auto}html.msa-old .msa-old__app .msa-old__body a,html.msa-old .msa-old__app .msa-old__files a{color: #900000;text-decoration: underline}html.msa-old .msa-old__files{margin: 0;padding: 0;list-style: none;font-size: 14px;line-height: 2;overflow-wrap: anywhere}html.msa-old .msa-old__foot{box-sizing: border-box;max-width: 1120px;margin: 0 auto;padding: 0 20px 24px;color: #4a4a4a;font-size: 12px;line-height: 1.8;text-align: center}@media (max-width: 760px){html.msa-old .msa-old__inner{padding: 0 12px}html.msa-old .msa-old__top .msa-old__inner{min-height: 0;padding-top: 12px;padding-bottom: 10px}html.msa-old .msa-old__seal{width: 52px}html.msa-old .msa-old__logo{gap: 10px}html.msa-old .msa-old__nav .msa-old__inner{padding: 0 4px}html.msa-old .msa-old__nav a{padding: 0 9px;font-size: 14px;line-height: 38px}html.msa-old .msa-old__main{grid-template-columns: minmax(0,1fr);gap: 14px;margin: 14px auto;padding: 0 12px}html.msa-old .msa-old__card{padding: 0 14px 12px;border-radius: 12px}html.msa-old .msa-old__app .msa-old__row{padding: 5px 0;font-size: 14px;line-height: 22px}html.msa-old .msa-old__article{padding: 2px 16px 18px}html.msa-old .msa-old__headline{font-size: 19px}html.msa-old .msa-old__body{font-size: 16px}}";
  const KEY_ENABLED = 'msa.enabled';
  const KEY_QUIET = 'msa.quietConsole';
  const STYLE_ID = 'mathsmart-art';

  let enabled = GM_getValue(KEY_ENABLED, true);
  const quiet = GM_getValue(KEY_QUIET, true);

  /* ---------- 旧版门户（portal.math.pku.edu.cn）----------
     未登录时主页和文章页都是没有页头的裸页，主页还把每个栏目的全部历史通知列出来，栏目自己的列表页已经打不开。
     脚本读出页面里的数据，整页重画：保留旧版的风格（红色横幅、白色校徽和院名、深红导航条、白色圆角卡片、深红日期），
     版式随窗口宽度伸缩。栏目列表用主页上那份完整的数据，在页内切换和翻页，不重新加载。 */
  function installOldPortal(css) {
    const root = document.documentElement;
    const keep = 10;      // 主页每个栏目显示的条数
    const perPage = 25;   // 栏目列表每页的条数
    const sealImage = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEoAAABICAYAAABRGGN6AAAACXBIWXMAAAsTAAALEwEAmpwYAAA5nmlUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4KPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iQWRvYmUgWE1QIENvcmUgNS42LWMxMzggNzkuMTU5ODI0LCAyMDE2LzA5LzE0LTAxOjA5OjAxICAgICAgICAiPgogICA8cmRmOlJERiB4bWxuczpyZGY9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkvMDIvMjItcmRmLXN5bnRheC1ucyMiPgogICAgICA8cmRmOkRlc2NyaXB0aW9uIHJkZjphYm91dD0iIgogICAgICAgICAgICB4bWxuczp4bXA9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC8iCiAgICAgICAgICAgIHhtbG5zOnhtcE1NPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvbW0vIgogICAgICAgICAgICB4bWxuczpzdFJlZj0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL3NUeXBlL1Jlc291cmNlUmVmIyIKICAgICAgICAgICAgeG1sbnM6c3RFdnQ9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZUV2ZW50IyIKICAgICAgICAgICAgeG1sbnM6ZGM9Imh0dHA6Ly9wdXJsLm9yZy9kYy9lbGVtZW50cy8xLjEvIgogICAgICAgICAgICB4bWxuczpwaG90b3Nob3A9Imh0dHA6Ly9ucy5hZG9iZS5jb20vcGhvdG9zaG9wLzEuMC8iCiAgICAgICAgICAgIHhtbG5zOnRpZmY9Imh0dHA6Ly9ucy5hZG9iZS5jb20vdGlmZi8xLjAvIgogICAgICAgICAgICB4bWxuczpleGlmPSJodHRwOi8vbnMuYWRvYmUuY29tL2V4aWYvMS4wLyI+CiAgICAgICAgIDx4bXA6Q3JlYXRvclRvb2w+QWRvYmUgUGhvdG9zaG9wIENDIDIwMTcgKFdpbmRvd3MpPC94bXA6Q3JlYXRvclRvb2w+CiAgICAgICAgIDx4bXA6Q3JlYXRlRGF0ZT4yMDE5LTAxLTE4VDE3OjI0OjQ2KzA4OjAwPC94bXA6Q3JlYXRlRGF0ZT4KICAgICAgICAgPHhtcDpNb2RpZnlEYXRlPjIwMTktMDEtMThUMTc6MjY6NDArMDg6MDA8L3htcDpNb2RpZnlEYXRlPgogICAgICAgICA8eG1wOk1ldGFkYXRhRGF0ZT4yMDE5LTAxLTE4VDE3OjI2OjQwKzA4OjAwPC94bXA6TWV0YWRhdGFEYXRlPgogICAgICAgICA8eG1wTU06SW5zdGFuY2VJRD54bXAuaWlkOmY1YzJkOTVkLTljZjAtNWE0Yi04M2EyLWU1OTg1ZDEzY2MzMTwveG1wTU06SW5zdGFuY2VJRD4KICAgICAgICAgPHhtcE1NOkRvY3VtZW50SUQ+eG1wLmRpZDpDQjA0NjNGRDY3QkYxMUU4OEI1RkJENjFEOEI0MTk3RjwveG1wTU06RG9jdW1lbnRJRD4KICAgICAgICAgPHhtcE1NOkRlcml2ZWRGcm9tIHJkZjpwYXJzZVR5cGU9IlJlc291cmNlIj4KICAgICAgICAgICAgPHN0UmVmOmluc3RhbmNlSUQ+eG1wLmlpZDpDQjA0NjNGQTY3QkYxMUU4OEI1RkJENjFEOEI0MTk3Rjwvc3RSZWY6aW5zdGFuY2VJRD4KICAgICAgICAgICAgPHN0UmVmOmRvY3VtZW50SUQ+eG1wLmRpZDpDQjA0NjNGQjY3QkYxMUU4OEI1RkJENjFEOEI0MTk3Rjwvc3RSZWY6ZG9jdW1lbnRJRD4KICAgICAgICAgPC94bXBNTTpEZXJpdmVkRnJvbT4KICAgICAgICAgPHhtcE1NOk9yaWdpbmFsRG9jdW1lbnRJRD54bXAuZGlkOkNCMDQ2M0ZENjdCRjExRTg4QjVGQkQ2MUQ4QjQxOTdGPC94bXBNTTpPcmlnaW5hbERvY3VtZW50SUQ+CiAgICAgICAgIDx4bXBNTTpIaXN0b3J5PgogICAgICAgICAgICA8cmRmOlNlcT4KICAgICAgICAgICAgICAgPHJkZjpsaSByZGY6cGFyc2VUeXBlPSJSZXNvdXJjZSI+CiAgICAgICAgICAgICAgICAgIDxzdEV2dDphY3Rpb24+c2F2ZWQ8L3N0RXZ0OmFjdGlvbj4KICAgICAgICAgICAgICAgICAgPHN0RXZ0Omluc3RhbmNlSUQ+eG1wLmlpZDpmNWMyZDk1ZC05Y2YwLTVhNGItODNhMi1lNTk4NWQxM2NjMzE8L3N0RXZ0Omluc3RhbmNlSUQ+CiAgICAgICAgICAgICAgICAgIDxzdEV2dDp3aGVuPjIwMTktMDEtMThUMTc6MjY6NDArMDg6MDA8L3N0RXZ0OndoZW4+CiAgICAgICAgICAgICAgICAgIDxzdEV2dDpzb2Z0d2FyZUFnZW50PkFkb2JlIFBob3Rvc2hvcCBDQyAyMDE3IChXaW5kb3dzKTwvc3RFdnQ6c29mdHdhcmVBZ2VudD4KICAgICAgICAgICAgICAgICAgPHN0RXZ0OmNoYW5nZWQ+Lzwvc3RFdnQ6Y2hhbmdlZD4KICAgICAgICAgICAgICAgPC9yZGY6bGk+CiAgICAgICAgICAgIDwvcmRmOlNlcT4KICAgICAgICAgPC94bXBNTTpIaXN0b3J5PgogICAgICAgICA8ZGM6Zm9ybWF0PmltYWdlL3BuZzwvZGM6Zm9ybWF0PgogICAgICAgICA8cGhvdG9zaG9wOkNvbG9yTW9kZT4zPC9waG90b3Nob3A6Q29sb3JNb2RlPgogICAgICAgICA8dGlmZjpPcmllbnRhdGlvbj4xPC90aWZmOk9yaWVudGF0aW9uPgogICAgICAgICA8dGlmZjpYUmVzb2x1dGlvbj43MjAwMDAvMTAwMDA8L3RpZmY6WFJlc29sdXRpb24+CiAgICAgICAgIDx0aWZmOllSZXNvbHV0aW9uPjcyMDAwMC8xMDAwMDwvdGlmZjpZUmVzb2x1dGlvbj4KICAgICAgICAgPHRpZmY6UmVzb2x1dGlvblVuaXQ+MjwvdGlmZjpSZXNvbHV0aW9uVW5pdD4KICAgICAgICAgPGV4aWY6Q29sb3JTcGFjZT42NTUzNTwvZXhpZjpDb2xvclNwYWNlPgogICAgICAgICA8ZXhpZjpQaXhlbFhEaW1lbnNpb24+NzQ8L2V4aWY6UGl4ZWxYRGltZW5zaW9uPgogICAgICAgICA8ZXhpZjpQaXhlbFlEaW1lbnNpb24+NzI8L2V4aWY6UGl4ZWxZRGltZW5zaW9uPgogICAgICA8L3JkZjpEZXNjcmlwdGlvbj4KICAgPC9yZGY6UkRGPgo8L3g6eG1wbWV0YT4KICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAKPD94cGFja2V0IGVuZD0idyI/PkuCSJAAAAAgY0hSTQAAeiUAAICDAAD5/wAAgOkAAHUwAADqYAAAOpgAABdvkl/FRgAAEutJREFUeNrsnHmUV8WVxz/dQxwQGsUoBgZmRKARN4QYRKKSALE9DkEFFdkFQgFpEnAZMYoiGhiZGBMCOFCAyr4o4DYGBCWAg+IoIPuOo8jgBJFNIIj0/FHfR1dXv/f7vUbg6DlT53CAt1Tduu/Wvd/7vVW/HM5gs3AW0ARoAOQD9YBaQGWgEnC2Hj0EHAT2A9uBjcAmYCWwzMDRMyVzUVERADlnQDmXAG2A5kBToDywxZv8ZmCfFHNAr+VJcecAdT2l1gGOAEuBt4DZBjZ8ZxVl3SS7AD2Bq6SYucCbwGIDe4LnvwdUBI4Yp4ikfs8DbgBaAjcBtWVlY4GJxin7268oC98HfgX0A44DM4BJBt7xnrlSE33BwCe6Vg14DTgXuFoW2A24y8AOPVMOuBxYZVzfWLgW6Ay0A3KB4cCfwg/xrVGUddYwALgXJ+TvAWvgsHVLrTNwHfAEzk8NMNA16OMx4OfALqAVMNC456P7OcB4Ld+uBpZ59yoABrgPZ3VPA8MMfHmqFJV7CpR0i/xNJGgdA8MNHNYjf5NfaQ/sNLAOWCfHHra2OCt5xPNX4DovAv4RmB8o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';
    const nameImage = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAaIAAABICAYAAAC0o/E/AAAACXBIWXMAAAsTAAALEwEAmpwYAAA7a2lUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4KPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iQWRvYmUgWE1QIENvcmUgNS42LWMxMzggNzkuMTU5ODI0LCAyMDE2LzA5LzE0LTAxOjA5OjAxICAgICAgICAiPgogICA8cmRmOlJERiB4bWxuczpyZGY9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkvMDIvMjItcmRmLXN5bnRheC1ucyMiPgogICAgICA8cmRmOkRlc2NyaXB0aW9uIHJkZjphYm91dD0iIgogICAgICAgICAgICB4bWxuczp4bXA9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC8iCiAgICAgICAgICAgIHhtbG5zOnhtcE1NPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvbW0vIgogICAgICAgICAgICB4bWxuczpzdFJlZj0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL3NUeXBlL1Jlc291cmNlUmVmIyIKICAgICAgICAgICAgeG1sbnM6c3RFdnQ9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZUV2ZW50IyIKICAgICAgICAgICAgeG1sbnM6ZGM9Imh0dHA6Ly9wdXJsLm9yZy9kYy9lbGVtZW50cy8xLjEvIgogICAgICAgICAgICB4bWxuczpwaG90b3Nob3A9Imh0dHA6Ly9ucy5hZG9iZS5jb20vcGhvdG9zaG9wLzEuMC8iCiAgICAgICAgICAgIHhtbG5zOnRpZmY9Imh0dHA6Ly9ucy5hZG9iZS5jb20vdGlmZi8xLjAvIgogICAgICAgICAgICB4bWxuczpleGlmPSJodHRwOi8vbnMuYWRvYmUuY29tL2V4aWYvMS4wLyI+CiAgICAgICAgIDx4bXA6Q3JlYXRvclRvb2w+QWRvYmUgUGhvdG9zaG9wIENDIDIwMTcgKFdpbmRvd3MpPC94bXA6Q3JlYXRvclRvb2w+CiAgICAgICAgIDx4bXA6Q3JlYXRlRGF0ZT4yMDE5LTAxLTE4VDE3OjI0OjQ2KzA4OjAwPC94bXA6Q3JlYXRlRGF0ZT4KICAgICAgICAgPHhtcDpNb2RpZnlEYXRlPjIwMTktMDEtMThUMTc6Mjc6NTQrMDg6MDA8L3htcDpNb2RpZnlEYXRlPgogICAgICAgICA8eG1wOk1ldGFkYXRhRGF0ZT4yMDE5LTAxLTE4VDE3OjI3OjU0KzA4OjAwPC94bXA6TWV0YWRhdGFEYXRlPgogICAgICAgICA8eG1wTU06SW5zdGFuY2VJRD54bXAuaWlkOjE1Y2JmODVmLTA4ODgtNTI0ZC05OWRhLWEzMjFjYTg0ZGY4MzwveG1wTU06SW5zdGFuY2VJRD4KICAgICAgICAgPHhtcE1NOkRvY3VtZW50SUQ+YWRvYmU6ZG9jaWQ6cGhvdG9zaG9wOjRmYTI0MzlkLTFiMDMtMTFlOS1iNTEyLWFiNDBhMWFiMGNmZjwveG1wTU06RG9jdW1lbnRJRD4KICAgICAgICAgPHhtcE1NOkRlcml2ZWRGcm9tIHJkZjpwYXJzZVR5cGU9IlJlc291cmNlIj4KICAgICAgICAgICAgPHN0UmVmOmluc3RhbmNlSUQ+eG1wLmlpZDpDQjA0NjNGQTY3QkYxMUU4OEI1RkJENjFEOEI0MTk3Rjwvc3RSZWY6aW5zdGFuY2VJRD4KICAgICAgICAgICAgPHN0UmVmOmRvY3VtZW50SUQ+eG1wLmRpZDpDQjA0NjNGQjY3QkYxMUU4OEI1RkJENjFEOEI0MTk3Rjwvc3RSZWY6ZG9jdW1lbnRJRD4KICAgICAgICAgPC94bXBNTTpEZXJpdmVkRnJvbT4KICAgICAgICAgPHhtcE1NOk9yaWdpbmFsRG9jdW1lbnRJRD54bXAuZGlkOkNCMDQ2M0ZENjdCRjExRTg4QjVGQkQ2MUQ4QjQxOTdGPC94bXBNTTpPcmlnaW5hbERvY3VtZW50SUQ+CiAgICAgICAgIDx4bXBNTTpIaXN0b3J5PgogICAgICAgICAgICA8cmRmOlNlcT4KICAgICAgICAgICAgICAgPHJkZjpsaSByZGY6cGFyc2VUeXBlPSJSZXNvdXJjZSI+CiAgICAgICAgICAgICAgICAgIDxzdEV2dDphY3Rpb24+c2F2ZWQ8L3N0RXZ0OmFjdGlvbj4KICAgICAgICAgICAgICAgICAgPHN0RXZ0Omluc3RhbmNlSUQ+eG1wLmlpZDowM2Y3OGQ1ZS1jZWZiLTk4NDEtYWUxMC0wMjU5ZTIyY2MyOTg8L3N0RXZ0Omluc3RhbmNlSUQ+CiAgICAgICAgICAgICAgICAgIDxzdEV2dDp3aGVuPjIwMTktMDEtMThUMTc6Mjc6NTQrMDg6MDA8L3N0RXZ0OndoZW4+CiAgICAgICAgICAgICAgICAgIDxzdEV2dDpzb2Z0d2FyZUFnZW50PkFkb2JlIFBob3Rvc2hvcCBDQyAyMDE3IChXaW5kb3dzKTwvc3RFdnQ6c29mdHdhcmVBZ2VudD4KICAgICAgICAgICAgICAgICAgPHN0RXZ0OmNoYW5nZWQ+Lzwvc3RFdnQ6Y2hhbmdlZD4KICAgICAgICAgICAgICAgPC9yZGY6bGk+CiAgICAgICAgICAgICAgIDxyZGY6bGkgcmRmOnBhcnNlVHlwZT0iUmVzb3VyY2UiPgogICAgICAgICAgICAgICAgICA8c3RFdnQ6YWN0aW9uPnNhdmVkPC9zdEV2dDphY3Rpb24+CiAgICAgICAgICAgICAgICAgIDxzdEV2dDppbnN0YW5jZUlEPnhtcC5paWQ6MTVjYmY4NWYtMDg4OC01MjRkLTk5ZGEtYTMyMWNhODRkZjgzPC9zdEV2dDppbnN0YW5jZUlEPgogICAgICAgICAgICAgICAgICA8c3RFdnQ6d2hlbj4yMDE5LTAxLTE4VDE3OjI3OjU0KzA4OjAwPC9zdEV2dDp3aGVuPgogICAgICAgICAgICAgICAgICA8c3RFdnQ6c29mdHdhcmVBZ2VudD5BZG9iZSBQaG90b3Nob3AgQ0MgMjAxNyAoV2luZG93cyk8L3N0RXZ0OnNvZnR3YXJlQWdlbnQ+CiAgICAgICAgICAgICAgICAgIDxzdEV2dDpjaGFuZ2VkPi88L3N0RXZ0OmNoYW5nZWQ+CiAgICAgICAgICAgICAgIDwvcmRmOmxpPgogICAgICAgICAgICA8L3JkZjpTZXE+CiAgICAgICAgIDwveG1wTU06SGlzdG9yeT4KICAgICAgICAgPGRjOmZvcm1hdD5pbWFnZS9wbmc8L2RjOmZvcm1hdD4KICAgICAgICAgPHBob3Rvc2hvcDpDb2xvck1vZGU+MzwvcGhvdG9zaG9wOkNvbG9yTW9kZT4KICAgICAgICAgPHRpZmY6T3JpZW50YXRpb24+MTwvdGlmZjpPcmllbnRhdGlvbj4KICAgICAgICAgPHRpZmY6WFJlc29sdXRpb24+NzIwMDAwLzEwMDAwPC90aWZmOlhSZXNvbHV0aW9uPgogICAgICAgICA8dGlmZjpZUmVzb2x1dGlvbj43MjAwMDAvMTAwMDA8L3RpZmY6WVJlc29sdXRpb24+CiAgICAgICAgIDx0aWZmOlJlc29sdXRpb25Vbml0PjI8L3RpZmY6UmVzb2x1dGlvblVuaXQ+CiAgICAgICAgIDxleGlmOkNvbG9yU3BhY2U+NjU1MzU8L2V4aWY6Q29sb3JTcGFjZT4KICAgICAgICAgPGV4aWY6UGl4ZWxYRGltZW5zaW9uPjQxODwvZXhpZjpQaXhlbFhEaW1lbnNpb24+CiAgICAgICAgIDxleGlmOlBpeGVsWURpbWVuc2lvbj43MjwvZXhpZjpQaXhlbFlEaW1lbnNpb24+CiAgICAgIDwvcmRmOkRlc2NyaXB0aW9uPgogICA8L3JkZjpSREY+CjwveDp4bXBtZXRhPgogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgIAo8P3hwYWNrZXQgZW5kPSJ3Ij8+dN5TmwAAACBjSFJNAAB6JQAAgIMAAPn/AACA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';
    // 文章页和栏目列表左侧的三张校园照片，选自北京大学官网「燕园特写」（www.pku.edu.cn/close-up_pku2026.html），直接引用官网的图片地址。
    const photos = [
      ['一树摇金风作画 千檐叠彩日题诗（摄影：高子涵）', 'https://www.pku.edu.cn/Uploads/Picture/2026/11/13/s6af68d309a5d1.jpg'],
      ['玉柱静立藏古意 琼林蔽日荫幽庭（摄影：高子涵）', 'https://www.pku.edu.cn/Uploads/Picture/2026/09/04/s6a9a8b4e9dd0e.jpg'],
      ['秋色张帷围博雅 绿波铺镜卧晴空（摄影：张灵馨）', 'https://www.pku.edu.cn/Uploads/Picture/2026/10/22/s6ad98fcbd0815.jpg'],
    ];
    const knownSections = ['学院通知', '学院制度及规定', '教务信息', '学生园地'];
    const make = (tag, className, text) => {
      const node = document.createElement(tag);
      if (className) node.className = className;
      if (text) node.textContent = text;
      return node;
    };
    const anchor = (text, href, className) => {
      const node = make('a', className, text);
      node.href = href;
      return node;
    };

    function mountStyle() {
      if (document.getElementById('mathsmart-art')) return;
      const style = make('style');
      style.id = 'mathsmart-art';
      style.textContent = css;
      (document.head || root).append(style);
    }
    const ready = () => root.classList.add('msa-old--ready');

    const homePath = location.pathname.replace(/[^/]*$/, 'main.php');
    const onHome = location.pathname === homePath;
    // 栏目列表的地址：主页加两个参数，原站不认识它们，照常给出主页。
    const sectionUrl = (title, page = 1) => `${homePath}?msa_section=${encodeURIComponent(title)}${page > 1 ? `&msa_page=${page}` : ''}`;

    function readSections() {
      return [...document.querySelectorAll('.module')].map(node => ({
        title: node.querySelector('.module_title')?.textContent.trim() ?? '',
        items: [...node.querySelectorAll('.module_content > a')].map(line => ({
          title: line.querySelector('.module_item')?.textContent.trim() ?? line.textContent.trim(),
          date: line.querySelector('.module_date')?.textContent.trim() ?? '',
          href: line.getAttribute('href'),
        })).filter(item => item.title && item.href),
      })).filter(section => section.title && section.items.length);
    }

    function readArticle() {
      const cards = [...document.querySelectorAll('.module_center')];
      const head = cards[0]?.querySelector('.article_header');
      if (!head) return;
      const meta = [...(head.querySelector('.article_date')?.childNodes ?? [])]
        .map(node => node.textContent.replace(/\s+/g, ' ').trim())
        .filter(text => text && text !== '[返回]' && !/载入作者失败/.test(text));
      // 「发布日期:」和后面的时间是两个节点，接回一句。
      const facts = [];
      for (const text of meta) {
        if (facts.length && /[:：]$/.test(facts[facts.length - 1])) facts[facts.length - 1] += ` ${text}`;
        else facts.push(text.replace(/^\[|\]$/g, ''));
      }
      return {
        title: head.querySelector('.article_title')?.textContent.trim() ?? document.title,
        facts,
        body: cards[0].querySelector('.module_content'),
        files: [...document.querySelectorAll('#news-attach a')]
          .map(link => ({ name: link.textContent.replace(/^\s*附件[:：]\s*/, '').trim(), href: link.href }))
          .filter(file => file.name),
      };
    }

    function start() {
      mountStyle();
      // 登录后的页面自带页头，就是旧版本来的样子，不动。
      if (document.querySelector('#top, #navi, ul.topnav')) { ready(); return; }
      const sections = onHome ? readSections() : [];
      const article = sections.length ? undefined : readArticle();
      if (!sections.length && !article) { ready(); return; }
      const names = sections.length ? sections.map(section => section.title) : knownSections;
      const footer = document.querySelector('#footer #text, #footer');

      if (!document.querySelector('meta[name="viewport"]')) {
        const meta = make('meta');
        meta.name = 'viewport';
        meta.content = 'width=device-width, initial-scale=1';
        document.head.append(meta);
      }
      const app = make('div', 'msa-old__app');
      const top = make('header', 'msa-old__top');
      const inner = make('div', 'msa-old__inner');
      const logo = anchor('', homePath, 'msa-old__logo');
      const seal = make('img', 'msa-old__seal');
      seal.src = sealImage;
      seal.alt = '北京大学';
      const name = make('img', 'msa-old__name');
      name.src = nameImage;
      name.alt = '北京大学数学科学学院 School of Mathematical Sciences, Peking University';
      logo.append(seal, name);
      const links = make('nav', 'msa-old__links');
      links.setAttribute('aria-label', '相关站点');
      links.append(anchor('MathSmart 新门户', 'https://mathsmart.pku.edu.cn/schedule'), anchor('邮件', 'https://mail.math.pku.edu.cn/'), anchor('对外主页', 'https://www.math.pku.edu.cn/'));
      inner.append(logo, links);
      top.append(inner);
      const bar = make('nav', 'msa-old__nav');
      bar.setAttribute('aria-label', '栏目');
      const strip = make('div', 'msa-old__inner');
      const tabs = new Map([['', anchor('首页', homePath)], ...names.map(title => [title, anchor(title, sectionUrl(title))])]);
      strip.append(...tabs.values());
      bar.append(strip);
      const main = make('main', 'msa-old__main');
      const foot = make('footer', 'msa-old__foot');
      if (footer) foot.append(...[...footer.childNodes].filter(node => node.nodeName !== 'SCRIPT').map(node => node.cloneNode(true)));
      app.append(top, bar, main, foot);

      const mark = current => {
        for (const [title, tab] of tabs) tab.classList.toggle('is-current', title === current);
      };
      const row = item => {
        const line = anchor('', item.href, 'msa-old__row');
        const title = make('span', 'msa-old__title', item.title);
        title.title = item.title;
        line.append(title, make('span', 'msa-old__date', item.date));
        return line;
      };
      const card = (title, side, className = '') => {
        const node = make('section', `msa-old__card ${className}`.trim());
        const head = make('div', 'msa-old__cardhead');
        head.append(make('h2', '', title));
        if (side) head.append(side);
        node.append(head);
        return node;
      };

      // 左侧图片栏：窗口够宽时才显示；哪张加载不出来就不显示哪张。
      function side() {
        const column = make('aside', 'msa-old__side');
        column.setAttribute('aria-label', '燕园风景');
        for (const [caption, source] of photos) {
          const picture = make('img');
          picture.src = source;
          picture.alt = caption;
          picture.title = caption;
          picture.loading = 'lazy';
          picture.decoding = 'async';
          picture.referrerPolicy = 'no-referrer';
          picture.addEventListener('error', () => picture.remove());
          column.append(picture);
        }
        return column;
      }
      const gallery = side();

      function pager(title, page, pages) {
        const node = make('div', 'msa-old__pager');
        const step = (text, target) => (target < 1 || target > pages || target === page
          ? make('span', 'msa-old__off', text) : anchor(text, sectionUrl(title, target)));
        const jump = make('input');
        jump.type = 'number';
        jump.min = '1';
        jump.max = String(pages);
        jump.setAttribute('aria-label', '跳转到第几页');
        jump.addEventListener('keydown', event => {
          if (event.key !== 'Enter') return;
          go(sectionUrl(title, Math.min(pages, Math.max(1, Math.trunc(Number(jump.value)) || page))));
        });
        const label = make('label', 'msa-old__jump', '跳转到 ');
        label.append(jump, ' 页');
        node.append(step('首页', 1), step('上一页', page - 1), make('span', 'msa-old__page', `第 ${page} / ${pages} 页`), step('下一页', page + 1), step('末页', pages), label);
        return node;
      }

      // 主页上的三种画面（主页、栏目列表）在页内切换；文章是另一个页面。
      function render() {
        if (article) {
          mark(new URLSearchParams(location.search).get('title') || undefined);
          const sheet = make('article', 'msa-old__card msa-old__article');
          const facts = make('p', 'msa-old__facts');
          facts.append(...article.facts.map(text => make('span', '', text)));
          const back = make('a', '', '[返回]');
          back.href = homePath;
          back.addEventListener('click', event => {
            if (history.length <= 1) return;
            event.preventDefault();
            history.back();
          });
          facts.append(back);
          const body = make('div', 'msa-old__body');
          if (article.body) body.append(...article.body.childNodes);
          sheet.append(make('h1', 'msa-old__headline', article.title), facts, body);
          main.classList.add('msa-old__main--side');
          main.replaceChildren(gallery, sheet);
          if (article.files.length) {
            const files = card('附件列表');
            const list = make('ul', 'msa-old__files');
            list.append(...article.files.map(file => {
              const item = make('li');
              item.append(anchor(file.name, file.href));
              return item;
            }));
            files.append(list);
            main.append(files);
          }
          return;
        }
        const query = new URLSearchParams(location.search);
        const picked = sections.find(section => section.title === query.get('msa_section'));
        main.classList.toggle('msa-old__main--side', Boolean(picked));
        if (picked) {
          const pages = Math.max(1, Math.ceil(picked.items.length / perPage));
          const page = Math.min(pages, Math.max(1, Math.trunc(Number(query.get('msa_page'))) || 1));
          const list = card(picked.title, make('span', 'msa-old__count', `共 ${picked.items.length} 条`));
          const rows = make('div', 'msa-old__rows');
          rows.append(...picked.items.slice((page - 1) * perPage, page * perPage).map(row));
          list.append(rows);
          if (pages > 1) list.append(pager(picked.title, page, pages));
          main.replaceChildren(gallery, list);
          mark(picked.title);
          document.title = `${picked.title} - 北京大学数学科学学院`;
          return;
        }
        main.replaceChildren(...sections.map(section => {
          const node = card(section.title, anchor('更多>>', sectionUrl(section.title), 'msa-old__more'));
          const rows = make('div', 'msa-old__rows');
          rows.append(...section.items.slice(0, keep).map(row));
          node.append(rows);
          return node;
        }));
        mark('');
        document.title = '北京大学数学科学学院 - 主页';
      }

      function go(url) {
        history.pushState(null, '', url);
        render();
        scrollTo(0, 0);
      }
      // 主页内的链接（栏目、翻页、回首页）不重新加载页面。
      if (!article) {
        app.addEventListener('click', event => {
          const link = event.target instanceof Element && event.target.closest('a[href]');
          if (!link || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          const url = new URL(link.href, location.href);
          if (url.origin !== location.origin || url.pathname !== homePath) return;
          event.preventDefault();
          go(url.pathname + url.search);
        });
        addEventListener('popstate', render);
      }

      render();
      document.body.prepend(app);
      root.classList.add('msa-old--rebuilt');
      ready();
    }

    root.classList.add('msa-old');
    mountStyle();
    // 画好之前先不露出原来的裸页；万一没画成，一秒半后照常显示。
    setTimeout(ready, 1500);
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
    else start();
  }

  // 集中处理站点模块和请求。导入原站函数可以沿用当前登录会话和下载行为。
  function createSiteNoticeApi(store) {
    const listCacheMs = 30_000;
    const siteModules = new Map();
    const noticePages = new Map();

    // 原站模块的地址带构建哈希。从已加载的资源里按文件名前缀找；同一前缀可能有多个文件。
    // 上次用过的地址记在脚本存储里，供没有加载过该模块的页面使用。
    function moduleUrls(chunk, endpoint) {
      const resources = performance.getEntriesByType('resource').map(entry => entry.name);
      for (const link of document.querySelectorAll('link[rel="modulepreload"][href]')) {
        resources.push(link.href);
      }
      const remembered = store?.get(`module:${endpoint}`);
      if (typeof remembered === 'string') resources.push(remembered);
      return [...new Set(resources.filter(resource => {
        try {
          const { origin, pathname } = new URL(resource, location.href);
          return origin === location.origin && pathname.startsWith(`/assets/${chunk}-`) && pathname.endsWith('.js');
        } catch {
          return false;
        }
      }))];
    }

    async function loadSiteFunction(chunk, endpoint, matches = source => source.includes(endpoint)) {
      if (!siteModules.has(endpoint)) {
        siteModules.set(endpoint, (async () => {
          const urls = moduleUrls(chunk, endpoint);
          if (!urls.length) throw new Error(`未找到 MathSmart 模块 ${chunk}`);
          // 导出别名会随构建改变，按函数源码里的接口路径识别。函数可能直接导出，也可能是导出对象的方法。
          for (const url of urls) {
            const module = await import(url).catch(() => null);
            for (const exported of Object.values(module ?? {})) {
              const owners = typeof exported === 'function' ? [[exported, null]]
                : exported && typeof exported === 'object' ? Object.values(exported).map(value => [value, exported]) : [];
              const found = owners.find(([value]) => typeof value === 'function' && matches(Function.prototype.toString.call(value)));
              if (found) {
                store?.set(`module:${endpoint}`, url);
                return found[1] ? found[0].bind(found[1]) : found[0];
              }
            }
          }
          throw new Error(`MathSmart 模块 ${chunk} 已变更`);
        })().catch(error => {
          siteModules.delete(endpoint);
          throw error;
        }));
      }
      return siteModules.get(endpoint);
    }

    function listNoticePage(page) {
      const cached = noticePages.get(page);
      if (cached && Date.now() < cached.expiresAt) return cached.request;
      const entry = { expiresAt: Infinity };
      entry.request = loadSiteFunction('internal-information', '/api/internal-information/list')
        .then(list => list({ page, size: 100 }))
        .then(response => {
          if (response?.code !== 200) throw new Error('MathSmart 公告列表读取失败');
          const data = response.data;
          const notices = Array.isArray(data) ? data : data?.content;
          if (!Array.isArray(notices)) throw new Error('MathSmart 公告列表格式已变更');
          entry.expiresAt = Date.now() + listCacheMs;
          return { notices, totalPages: data.totalPages, last: data.last };
        }).catch(error => {
          noticePages.delete(page);
          throw error;
        });
      noticePages.set(page, entry);
      return entry.request;
    }

    async function listNotices() {
      return (await listNoticePage(0)).notices;
    }

    async function listBoardNotices(signal) {
      const rows = new Map();
      for (let index = 0; !signal?.aborted; index++) {
        const page = await listNoticePage(index);
        for (const notice of page.notices) {
          if (notice?.id != null) rows.set(String(notice.id), notice);
        }
        if (page.last || !page.notices.length || !Number.isSafeInteger(page.totalPages) || index + 1 >= page.totalPages) break;
      }
      return [...rows.values()];
    }

    async function downloadAttachment(file) {
      const download = await loadSiteFunction('attachment', '/api/files/download/');
      await download(file);
    }

    async function getNotice(id) {
      const cached = await listNotices().then(notices => notices.find(notice => String(notice.id) === id), () => undefined);
      if (cached) return cached;

      const get = await loadSiteFunction('internal-information', '/api/internal-information/{id}',
        source => /\.get\(\s*`\/api\/internal-information\/\$\{[^}]+\}`/.test(source));
      const response = await get(encodeURIComponent(id));
      if (response?.code !== 200 || String(response.data?.id) !== id) throw new Error('公告不可用');
      return response.data;
    }

    // 学生的待办和原站首页一致：自己在本机新建的，加上待处理的活动室预约邀请。
    // 返回 { items, failed }；接口读不到时仍给出本机的待办。
    // 我的待办：和原站「待办事项管理」页读同一份数据（它调的 scheduleApi.getTodoList），规则也照它的来：
    // 已完成、已取消、已忽略、已看过的不算待办；新的在前；每条的去向和按钮文字与管理页一致。
    // 管理页另外给审批人合并的「待我审批」来自教师端接口，学生用不到，这里不取。
    async function listTodos() {
      try {
        const getTodoList = await loadSiteFunction('index', '/api/schedule/todos',
          source => /["'`]\/api\/schedule\/todos["'`]/.test(source) && /method:\s*["']get["']/.test(source));
        const response = await getTodoList();
        const payload = response?.data?.data ?? response?.data ?? response;
        const rows = Array.isArray(payload) ? payload : payload?.content;
        if (!Array.isArray(rows)) throw new Error('MathSmart 待办列表格式已变更');
        const finished = todo => todo.isViewed || ['completed', 'ignored', 'done', 'cancelled', 'rejected'].includes(String(todo.status || '').toLowerCase());
        const approval = todo => /-reservation$/.test(String(todo.referenceType || ''))
          && (todo.isReservationApproval === true || /[（(]审批[）)]\s*$/.test(todo.title || todo.text || ''));
        const created = todo => (typeof todo.createTime === 'number' ? todo.createTime : Date.parse(todo.createTime)) || 0;
        const items = rows.filter(todo => todo && !finished(todo)).sort((first, second) => created(second) - created(first)).map(todo => {
          const reservation = /-reservation$/.test(String(todo.referenceType || '')) && !approval(todo);
          const detail = String(todo.detailUrl || '').trim();
          // 活动室预约邀请去「我参加的」；有处理地址的去那里；其余在管理页里打开这一条。
          const path = todo.referenceType === 'activity-room-reservation' && !approval(todo)
            ? `/activity-room/my-participations${todo.referenceId ? `?id=${encodeURIComponent(todo.referenceId)}` : ''}`
            : detail || `/schedule/todo-list?todoId=${encodeURIComponent(todo.id)}`;
          return {
            id: String(todo.id),
            title: String(todo.title || todo.text || ''),
            time: String(todo.scheduledTime || todo.time || ''),
            description: String(todo.description || ''),
            action: reservation ? '查看预约' : todo.status === 'pending' && detail ? '去处理' : '查看详情',
            path,
          };
        });
        return { items, failed: false };
      } catch (error) {
        console.warn('[MathSmart-Art] 读取待办失败', error);
        return { items: [], failed: true };
      }
    }

    // 今天是第几教学周。原站的校历在一个状态仓库里（academicCalendar），算周次的函数在日期模块里：
    // 先让仓库把当前学年读进来，再调那个函数。两者都按特征识别，原站改了就读不到，首页只显示日期和星期。
    async function getTeachingWeek() {
      const today = new Date();
      const date = [today.getFullYear(), today.getMonth() + 1, today.getDate()].map(part => String(part).padStart(2, '0')).join('-');
      const exports = async chunk => {
        const found = [];
        for (const url of moduleUrls(chunk, `week:${chunk}`)) {
          const module = await import(url).catch(() => null);
          found.push(...Object.values(module ?? {}));
        }
        return found;
      };
      const useCalendar = (await exports('calendar')).find(value => typeof value === 'function' && value.$id === 'academicCalendar');
      await useCalendar?.().fetchCurrentYear?.();
      const termInfo = (await exports('date')).find(value => typeof value === 'function'
        && /weekNo/.test(Function.prototype.toString.call(value)) && /isInTerm/.test(Function.prototype.toString.call(value)));
      const info = termInfo?.(date);
      if (!info || typeof info !== 'object') return null;
      return { inTerm: Boolean(info.isInTerm), week: Number(info.weekNo) || 0, semester: String(info.semester?.name || '') };
    }

    return { listNotices, listBoardNotices, getNotice, downloadAttachment, listTodos, getTeachingWeek };
  }

  function getNoticeAttachments(value) {
    if (typeof value === 'string') {
      try {
        value = JSON.parse(value);
      } catch {
        return [];
      }
    }
    if (!Array.isArray(value)) return [];

    const files = new Map();
    for (const file of value) {
      const storageName = file?.storageName || String(file?.fileUrl ?? '')
        .match(/\/api\/files\/(?:download|preview)\/([^/?#]+)/)?.[1];
      if (typeof storageName !== 'string' || !/^[\w.-]+$/.test(storageName)
        || storageName === '.' || storageName === '..' || files.has(storageName)) continue;
      files.set(storageName, {
        storageName,
        name: file.originalName || file.fileName || storageName,
      });
    }
    return [...files.values()];
  }

  function renderNoticeAttachments(section, files, downloadAttachment, noticeKey = '') {
    const panel = document.createElement('section');
    panel.className = 'msa-notice-attachments';
    panel.dataset.noticeKey = noticeKey;
    panel.setAttribute('aria-label', '附件');

    const heading = document.createElement('h4');
    heading.textContent = '附件';
    const list = document.createElement('ul');
    for (const file of files) {
      const item = document.createElement('li');
      const label = document.createElement('span');
      label.textContent = file.name;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'el-button el-button--primary is-link';
      button.textContent = '下载';
      button.setAttribute('aria-label', `下载 ${file.name}`);
      button.addEventListener('click', async () => {
        button.disabled = true;
        button.textContent = '下载中…';
        try {
          await downloadAttachment(file);
          button.textContent = '下载';
        } catch (error) {
          console.warn('[MathSmart-Art] 读取下载功能失败', error);
          button.textContent = '重试下载';
        } finally {
          button.disabled = false;
        }
      });
      item.append(label, button);
      list.append(item);
    }
    panel.append(heading, list);
    section.append(panel);
    return panel;
  }

  // 识别被点击的首页公告，把对应附件追加到当前打开的弹窗。
  function installNoticeAttachments({ listNotices, downloadAttachment }, isHomePage) {
    const categoriesBySection = {
      '教务信息': 'academic-info',
      '学生园地': 'student-garden',
      '学院通知': 'college-notice',
      '通知公告': 'announcement',
    };
    const cardSelector = '.notice-item-student, .notice-item-teacher';
    const dialogSectionSelector = '[role="dialog"] .notice-detail > .detail-section';
    const nativeAttachmentsSelector = '.attachment-section, .attachment-panel, .attachment-list, .attachments-list, .attachment-row';
    const panelClass = 'msa-notice-attachments';
    let selection;
    let pendingFrame = false;

    const cleanTitle = value => String(value ?? '').trim().replace(/\s+/g, ' ');
    const cleanTime = value => String(value ?? '').match(/\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}(?::\d{2})?/)?.[0]
      .replace('T', ' ');

    function findNotice(notices, picked) {
      if (picked.id) return notices.find(notice => String(notice.id) === picked.id);

      const matches = notices.filter(notice => {
        const time = cleanTime(notice.publishTime || notice.createTime);
        const categories = String(notice.category ?? '').split(',').map(category => category.trim());
        return time && time.slice(0, picked.time.length) === picked.time
          && cleanTitle(notice.title) === picked.title
          && picked.categories.some(category => categories.includes(category));
      });
      return matches.length === 1 ? matches[0] : undefined;
    }

    function findOpenSection(picked) {
      if (!isHomePage()) return;
      for (const section of document.querySelectorAll(dialogSectionSelector)) {
        const time = cleanTime(section.querySelector('.detail-time')?.textContent);
        if (section.getClientRects().length && time === picked.time
          && cleanTitle(section.querySelector('.detail-title')?.textContent) === picked.title) return section;
      }
    }

    async function refresh() {
      const picked = selection;
      if (!picked || picked.started) return;
      const section = findOpenSection(picked);
      if (!section) return;

      picked.started = true;
      const existing = section.querySelector(`:scope > .${panelClass}`);
      if (existing?.dataset.noticeKey === picked.key) return;
      existing?.remove();
      if (section.querySelector(nativeAttachmentsSelector)) return;

      try {
        const notice = findNotice(await listNotices(), picked);
        const files = getNoticeAttachments(notice?.attachments);
        // 请求返回时用户可能已关闭弹窗，或打开了另一篇公告。
        if (selection !== picked || findOpenSection(picked) !== section
          || section.querySelector(nativeAttachmentsSelector) || !files.length) return;
        renderNoticeAttachments(section, files, downloadAttachment, picked.key);
      } catch (error) {
        console.warn('[MathSmart-Art] 读取首页公告附件失败', error);
      }
    }

    function scheduleRefresh() {
      if (!selection || selection.started || pendingFrame) return;
      pendingFrame = true;
      requestAnimationFrame(() => {
        pendingFrame = false;
        refresh();
      });
    }

    document.addEventListener('click', event => {
      if (!isHomePage()) return;
      const card = event.target instanceof Element && event.target.closest(cardSelector);
      if (!card) return;
      const label = card.closest('.el-card')?.querySelector('.el-card__header .card-header-title')?.textContent.trim();
      const category = categoriesBySection[label];
      const role = card.classList.contains('notice-item-student') ? 'student' : 'teacher';
      const title = cleanTitle(card.querySelector('.notice-title-text')?.textContent);
      const time = cleanTime(card.querySelector('.notice-date')?.textContent);
      const id = card.dataset.noticeId || card.dataset.id;
      if (!title || !time || (!id && !category)) return;
      const categories = category ? [`${category}-${role}`] : [];
      if (role === 'teacher' && category !== 'announcement') categories.push(category);
      const key = id || JSON.stringify([category, role, title, time]);
      selection = { id, categories, title, time, key, started: false };
      scheduleRefresh();
    }, true);

    function watchBody() {
      new MutationObserver(scheduleRefresh).observe(document.body, { childList: true, subtree: true });
    }
    if (document.body) watchBody();
    else document.addEventListener('DOMContentLoaded', watchBody, { once: true });
  }

  const MATH_SCHOOL_HOME = 'https://math.pku.edu.cn/';
  const MATH_SEMINAR_INDEX = `${MATH_SCHOOL_HOME}kxyj/xsbg/tlb/index.htm`;

  function parseMathSeminars(html) {
    const template = document.createElement('template');
    template.innerHTML = html;
    const talks = new Map();

    function text(node) {
      const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
      const parts = [];
      while (walker.nextNode()) parts.push(walker.currentNode.textContent);
      return parts.join(' ').replace(/\s+/g, ' ').trim();
    }

    const datePrefix = /^\d{1,2}\s*(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)(?:\s+|$)/i;
    const fieldLabel = /(?:时间|报告人)\s*[:：]/;
    for (const anchor of template.content.querySelectorAll('a[href]')) {
      let url;
      try { url = new URL(anchor.getAttribute('href'), MATH_SCHOOL_HOME); }
      catch { continue; }
      if (url.origin !== 'https://math.pku.edu.cn' || !url.pathname.startsWith('/kxyj/xsbg/') || talks.has(url.href)) continue;

      const label = text(anchor);
      const row = anchor.closest('li') || anchor;
      const description = row === anchor ? label : text(row);
      const fields = description.split(/(时间|报告人)\s*[:：]/);
      const timeIndex = fields.indexOf('时间');
      const speakerIndex = fields.indexOf('报告人');
      const title = label.split(fieldLabel)[0].replace(datePrefix, '').trim();
      const time = timeIndex > 0 ? fields[timeIndex + 1].trim() : '';
      const speaker = speakerIndex > 0 ? fields[speakerIndex + 1].trim() : '';
      if (title && time && speaker) talks.set(url.href, { url: url.href, title, time, speaker });
    }
    return [...talks.values()];
  }

  function fetchMathSeminars() {
    return new Promise((resolve, reject) => {
      const fail = () => reject(new Error('无法读取数院官网的学术报告'));
      GM_xmlhttpRequest({
        method: 'GET',
        url: MATH_SCHOOL_HOME,
        anonymous: true,
        timeout: 10_000,
        onerror: fail,
        ontimeout: fail,
        onabort: fail,
        onload(response) {
          if (response.status < 200 || response.status >= 300 || typeof response.responseText !== 'string') { fail(); return; }
          try {
            const talks = parseMathSeminars(response.responseText);
            if (talks.length) resolve(talks);
            else fail();
          } catch { fail(); }
        },
      });
    });
  }

  function createSeminarSection(loadSeminars) {
    const make = (tag, className, text) => {
      const node = document.createElement(tag);
      if (className) node.className = className;
      if (text) node.textContent = text;
      return node;
    };
    const section = make('section', 'el-card notice-section msa-seminars');
    const header = make('div', 'el-card__header');
    const more = make('a', 'msa-more', '官网更多报告');
    more.href = MATH_SEMINAR_INDEX;
    header.append(make('h3', 'card-header-title', '学术报告'), more);
    const body = make('div', 'el-card__body');
    const status = make('p', 'msa-status');
    status.setAttribute('role', 'status');
    body.append(status);
    section.append(header, body);

    async function load() {
      status.textContent = '正在读取学术报告…';
      try {
        const talks = await loadSeminars();
        const list = make('ul');
        for (const talk of talks) {
          const item = make('li', 'msa-seminar');
          const title = make('a', 'msa-seminar__title', talk.title);
          title.href = talk.url;
          const meta = make('p', 'msa-seminar__meta');
          meta.append(make('span', '', talk.time), make('span', '', talk.speaker));
          item.append(title, meta);
          list.append(item);
        }
        body.replaceChildren(list);
      } catch {
        status.textContent = '暂时无法读取学术报告。';
        const retry = make('button', 'msa-link', '重试');
        retry.type = 'button';
        retry.addEventListener('click', load);
        status.append(retry);
      }
    }

    load();
    return section;
  }

  // 统一页头、学生首页、通知阅读和业务页外壳。结构与类名按 DESIGN.md 编写。
  function installPortal({ noticeApi, isHomePage, isEnabled, loadSeminars, store, disable }) {
    /* ---------- 原站约定 ---------- */
    const params = ['msa-notice', 'msa-title', 'msa-time', 'msa-category', 'msa-view'];
    const categories = {
      '教务信息': 'academic-info-student',
      '学生园地': 'student-garden-student',
      '学院通知': 'college-notice-student',
      '通知公告': 'announcement-student',
    };
    const sectionKeys = { '教务信息': 'academic', '学生园地': 'garden', '学院通知': 'college', '通知公告': 'announcement' };
    const boards = { academic: '教务信息', garden: '学生园地', college: '学院通知', notices: '全部通知' };
    const views = { home: '首页', ...boards };
    const legacyBoards = { '/schedule/academic-notice': 'academic', '/schedule/student-garden': 'garden', '/schedule/college-notice': 'college' };
    const legacyCategories = Object.fromEntries(Object.entries(boards)
      .map(([view, label]) => [categories[label], view]).filter(([category]) => category));
    const pageHeaders = '.page-header, .page-head, .workbench-header, .workspace-header, .dashboard-header';
    const moduleHeaders = '.top-navbar, .main-layout > .header, .module-shell > .header';
    const nativeHeaders = `${pageHeaders}, ${moduleHeaders}, .welcome-header, .app-header, .site-header, header`;
    const nativeLayers = '.floating-back-wrap, .el-overlay, [role="dialog"], script, style, template';
    const workspaceRoots = '.subsystem-selection, .subsystem-modules, .workbench-container, .workspace-container, .dashboard-container, .workbench-page, .workspace-page, .dashboard-page';
    const workspaceGroups = '.workbench-grid, .workspace-grid, .dashboard-grid, .module-grid, .function-grid, .app-grid, .service-grid, .shortcut-grid, .quick-links, .platform-grid, .platform-cards, .quick-entry-grid';
    const shortcutTypes = 'a, button, .el-card, .module-card, .service-item, .function-card, .shortcut-card, .platform-card, .quick-entry, [role="link"], [role="button"]';
    const accountLabels = new Set(['个人中心', '我的账户', '预约总览', '退出登录', '登录', '旧内网', '学院邮箱', '学院官网', '工作台']);
    const noticeMoreLabel = /^(?:更多|查看(?:全部|所有|更多)|全部)(?:通知|公告|教务信息|学院通知|学生园地)?$/;
    const actionElements = 'a, button, input, select, textarea, [role="button"]';
    const todoItems = '.msa-home > .msa-todos .msa-todo, .todo-section:not(.msa-x-tasks) :is(.todo-list-student li, .todo-item-student, .todo-item)';
    const hiddenClasses = ['msa-x-title', 'msa-x-titlebar', 'msa-x-control', 'msa-x-banner', 'msa-x-search', 'msa-x-sidemenu', 'msa-x-rooms', 'msa-x-dir', 'msa-x-todo'];
    const favoritesTab = '收藏';
    // 重新设计过的业务页。不在这里的页面一律保持原站的样子，脚本不加页头、不改样式；
    // 首页（含通知公告）和工作台另外判断。以后设计了新的页面，把路径前缀加进来。
    const designedPages = ['/activity-room', '/directory', '/schedule/todo-list', '/me'];
    // 通知列表在这个宽度以上分两列，和 50-reading.css 里的断点一致。
    const wideBoard = matchMedia('(min-width: 1200px)');

    /* ---------- 状态 ---------- */
    const searchQueries = new Map();
    const workbenchChildren = new Set();
    const homeOrigins = new Map();
    const saved = store?.get('favorites');
    const favorites = new Set(Array.isArray(saved) ? saved : []);
    let home;
    let shell;
    let article;
    let articleKey;
    let board;
    let boardRequest;
    let boardNotices = [];
    let nativePage;
    let searchScope;
    let homeTitle;
    let homeUrl;
    let noticeIndex = [];
    let accountActions = new Map();
    let accountName = typeof store?.get('name') === 'string' ? store.get('name') : '';
    let workbenchEntry;
    let workbenchPath;
    let workbenchVisit;
    let watchedRouter;
    let legacyRedirect;
    let homeNote;
    let homeLayout;
    let homeCards = new Set();
    let workbenchFilter = '';
    // 只有主动换教室时才允许概览代为打开房间，离开该路线即清除意图。
    // 在下拉里选了一间还不知道编号的活动室时，要先回列表页再替用户点它的「预约」。
    // 这个待办记在会话存储里：中途整页重新加载也不会丢，否则就会停在列表页（按时间查看）。
    let roomHandoff = (() => { try { return JSON.parse(sessionStorage.getItem('msa.roomHandoff')) || undefined; } catch { return undefined; } })();
    const keepRoomHandoff = value => {
      roomHandoff = value;
      try { value ? sessionStorage.setItem('msa.roomHandoff', JSON.stringify(value)) : sessionStorage.removeItem('msa.roomHandoff'); } catch { /* 只是不能跨刷新记住。 */ }
    };
    let openingRoom;
    let roomList = Array.isArray(store?.get('roomList')) ? store.get('roomList') : [];
    let roomIds = store?.get('roomIdsByCode') ?? {};
    let roomsListUrl = '/activity-room/activity-room';
    let boardPage = { view: '', query: '', index: 0 };
    let savedScroll;
    let pending = false;

    /* ---------- 小工具 ---------- */
    const cleanTitle = value => String(value ?? '').trim().replace(/\s+/g, ' ');
    const cleanTime = value => String(value ?? '').match(/\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}(?::\d{2})?/)?.[0].replace('T', ' ');
    const actionLabel = node => cleanTitle(node?.textContent).replace(/\s+/g, '');
    const normalizePath = path => path?.replace(/\/+$/, '') || '/';
    const normalClick = event => !event.defaultPrevented && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
    const part = selector => shell.querySelector(selector);

    function element(tag, className, text) {
      const node = document.createElement(tag);
      if (className) node.className = className;
      if (text) node.textContent = text;
      return node;
    }

    function button(className, text) {
      const node = element('button', className, text);
      node.type = 'button';
      return node;
    }

    function link(text, href, className) {
      const node = element('a', className, text);
      node.href = href;
      return node;
    }

    function setText(node, text) {
      if (node.textContent !== text) node.textContent = text;
    }

    // 给一组原站节点加上类名，并从不再属于这组的节点上去掉。
    function setNativeClasses(root, className, nodes) {
      const next = new Set(nodes);
      for (const old of root.querySelectorAll(`.${className}`)) {
        if (!next.has(old)) old.classList.remove(className);
      }
      for (const node of next) node.classList.add(className);
    }

    /* ---------- 地址与路由 ---------- */
    function viewQuery(url) {
      return url.protocol === 'file:' ? new URLSearchParams(url.hash.slice(1)) : url.searchParams;
    }

    function pageUrl(picked, view = 'home') {
      const offline = location.protocol === 'file:';
      const url = new URL(isHomePage() || offline ? location.href : '/schedule', location.href);
      const query = viewQuery(url);
      params.forEach(key => query.delete(key));
      if (offline) query.delete('preview-page');
      if (view !== 'home') query.set('msa-view', view);
      if (picked?.id) query.set('msa-notice', picked.id);
      else if (picked) {
        query.set('msa-title', picked.title);
        query.set('msa-time', picked.time);
        query.set('msa-category', picked.category);
      }
      if (url.protocol === 'file:') url.hash = query.toString();
      return url;
    }

    function currentNotice() {
      const query = viewQuery(new URL(location.href));
      const id = query.get('msa-notice');
      const title = query.get('msa-title');
      const time = cleanTime(query.get('msa-time'));
      const category = query.get('msa-category');
      if (id) return { id };
      if (title && time && Object.values(categories).includes(category)) return { title, time, category };
    }

    function currentView() {
      const view = viewQuery(new URL(location.href)).get('msa-view');
      return Object.hasOwn(views, view) && (!currentNotice() || Object.hasOwn(boards, view)) ? view : 'home';
    }

    function originView(origin) {
      const view = viewQuery(new URL(origin)).get('msa-view');
      return Object.hasOwn(views, view) ? view : 'home';
    }

    function siteRouter() {
      const pageWindow = typeof unsafeWindow === 'undefined' ? window : unsafeWindow;
      return pageWindow.document.querySelector('#app')?.__vue_app__?.config?.globalProperties?.$router;
    }

    async function navigate(url) {
      try {
        const router = siteRouter();
        if (router) await router.push(url.pathname + url.search + url.hash);
        else if (url.pathname === location.pathname) history.pushState(history.state, '', url);
        else return false;
        sync();
        return location.href === url.href;
      } catch {
        return false;
      }
    }

    function navigateLink(event, url) {
      if (!normalClick(event)) return;
      workbenchVisit = undefined;
      event.preventDefault();
      return navigate(url).then(opened => {
        if (!opened) location.assign(url);
        return opened;
      });
    }

    function openNativePath(path) {
      const router = siteRouter();
      if (router?.push) router.push(path).catch(() => location.assign(path));
      else location.assign(path);
    }

    function scroller() {
      for (let ancestor = home?.parentElement || nativePage?.root; ancestor && ancestor !== document.body; ancestor = ancestor.parentElement) {
        if (/(auto|scroll)/.test(getComputedStyle(ancestor).overflowY)) return ancestor;
      }
      return document.scrollingElement;
    }

    /* ---------- 工作台识别 ---------- */
    const floatingAction = label => [...document.querySelectorAll('.floating-back-wrap .action-segment')]
      .find(action => actionLabel(action) === label);
    const nativeWorkbench = () => floatingAction('返回工作台');
    const isWorkbenchLabel = value => /^(工作台|(?:student|user)?[-_ ]?(?:workbench|workspace|dashboard))$/i.test(cleanTitle(value));
    const isAuthPath = path => /^\/(?:login|auth|cas|callback)(?:\/|$)/i.test(path);
    const isWorkbenchChild = path => Boolean(workbenchPath && path !== workbenchPath
      && (workbenchChildren.has(path) || (workbenchPath !== '/' && path.startsWith(`${workbenchPath}/`))));

    function findWorkbench(router, route, path) {
      if (workbenchVisit && Date.now() > workbenchVisit.until) workbenchVisit = undefined;
      if (workbenchVisit && location.href !== workbenchVisit.from) {
        if (!workbenchPath && !isHomePage() && !isAuthPath(path) && !legacyBoards[path]) workbenchPath = path;
        workbenchVisit = undefined;
      }
      const known = path.match(/^\/(?:[^/]+\/)?(?:workbench|workspace|dashboard)(?=\/|$)/i)?.[0];
      const records = [...(route?.matched ?? []), ...(router?.getRoutes?.() ?? [])];
      const registered = records.find(record => record.path?.startsWith('/') && !/[:*]/.test(record.path)
        && (isWorkbenchLabel(record.name) || isWorkbenchLabel(record.meta?.title)));
      if (!workbenchPath) {
        if (records.some(record => record.path === '/subsystem-selection')) workbenchPath = '/subsystem-selection';
        else if (registered) workbenchPath = normalizePath(registered.path);
        else if (known) workbenchPath = known;
        else if (!isHomePage() && isWorkbenchLabel(route?.meta?.title)) workbenchPath = path;
      }
    }

    function openWorkbench(action = workbenchEntry) {
      if (action) {
        if (!workbenchPath && isHomePage()) workbenchVisit = { from: location.href, until: Date.now() + 5000 };
        action.click();
      } else if (workbenchPath) {
        openNativePath(workbenchPath);
      }
    }

    function workbenchParent(route, path) {
      if (!workbenchPath || path === workbenchPath) return;
      const platforms = `${workbenchPath}/category/`;
      if (path.startsWith(platforms)) return workbenchPath;
      const platform = route?.query?.categoryId;
      // 工作台把三个平台的模块放在一起，从平台带参进入的业务页也直接回工作台。
      if (route?.query?.from && typeof platform === 'string' && /^[a-z][a-z0-9-]*$/.test(platform)) return workbenchPath;
      if (isWorkbenchChild(path)) return workbenchPath;
    }

    /* ---------- 原站旧通知列表 ---------- */
    function noticeBoardFor(path, title, category) {
      if (path === '/schedule/academic-notice' && Object.hasOwn(legacyCategories, category)) return legacyCategories[category];
      return legacyBoards[path] || (/^\/schedule\/[^/]+$/.test(path)
        && Object.keys(boards).find(view => boards[view] === cleanTitle(title)));
    }

    function redirectLegacyBoard(router, route, path) {
      if (!isEnabled() || isHomePage()) return false;
      const category = route?.query?.category ?? new URLSearchParams(location.search).get('category');
      const view = noticeBoardFor(path, route?.meta?.title, category);
      if (!view) { legacyRedirect = undefined; return false; }
      const from = location.href;
      if (legacyRedirect === from) return true;
      legacyRedirect = from;
      const target = pageUrl(null, view);
      if (!router?.replace) location.replace(target);
      else {
        Promise.resolve().then(() => router.replace(target.pathname + target.search + target.hash))
          .catch(() => {}).then(() => {
            if (location.href === from) location.replace(target);
            else schedule();
          });
      }
      return true;
    }

    /* ---------- 页头 ---------- */
    function buildShell() {
      const root = element('header', 'msa-shell');
      const topbar = element('div', 'msa-topbar');
      const bar = element('div', 'msa-topbar__inner');
      const brand = link('MathSmart', pageUrl(), 'msa-brand');
      brand.addEventListener('click', event => navigateLink(event, pageUrl()));

      const nav = element('nav', 'msa-nav');
      nav.setAttribute('aria-label', 'MathSmart 导航');
      const workbench = button('msa-nav__link', '工作台');
      workbench.dataset.nav = 'workbench';
      workbench.hidden = true;
      workbench.addEventListener('click', () => { closeMenus(); openWorkbench(); });
      nav.append(viewLink('home'), buildNoticeMenu(), workbench, buildLinksMenu());

      const search = element('form', 'msa-search');
      search.setAttribute('role', 'search');
      const input = element('input');
      input.type = 'search';
      const submit = element('button');
      submit.setAttribute('aria-label', '搜索');
      search.append(input, submit);
      search.addEventListener('submit', async event => {
        event.preventDefault();
        searchQueries.set(searchScope, input.value);
        if (nativePage?.search) { updateNativeSearch(input.value, true); return; }
        if (currentNotice()) {
          const url = pageUrl(null, currentView());
          if (!await navigate(url)) { location.assign(url); return; }
        }
        updateSearch();
      });
      input.addEventListener('input', () => {
        searchQueries.set(searchScope, input.value);
        if (nativePage?.search) updateNativeSearch(input.value);
        else if (!currentNotice()) updateSearch();
      });

      bar.append(brand, nav, search, buildAccount());
      topbar.append(bar);
      root.append(topbar);
      return root;
    }

    function viewLink(view, className = 'msa-nav__link') {
      const anchor = link(views[view], pageUrl(null, view), className);
      anchor.dataset.view = view;
      anchor.addEventListener('click', async event => {
        if (!normalClick(event)) return;
        closeMenus();
        if (await navigateLink(event, pageUrl(null, view))) scroller().scrollTop = 0;
      });
      return anchor;
    }

    // 通知公告：鼠标移入或键盘聚焦时展开栏目；触屏第一次点按展开，再点进入全部通知。
    function buildNoticeMenu() {
      const group = element('div', 'msa-nav__group');
      const all = viewLink('notices');
      all.textContent = '通知公告';
      const list = element('div', 'msa-popover');
      list.id = 'msa-notice-menu';
      list.hidden = true;
      all.setAttribute('aria-haspopup', 'true');
      all.setAttribute('aria-controls', list.id);
      all.setAttribute('aria-expanded', 'false');
      list.append(...Object.keys(boards).map(view => viewLink(view, 'msa-popover__item')));
      group.append(all, list);
      let pointer = 'mouse';
      group.addEventListener('pointerdown', event => { pointer = event.pointerType; }, true);
      group.addEventListener('pointerenter', event => {
        if (event.pointerType === 'mouse') setNoticeMenu(true);
      });
      group.addEventListener('pointerleave', event => {
        if (event.pointerType === 'mouse' && !list.contains(document.activeElement)) setNoticeMenu(false);
      });
      group.addEventListener('focusin', () => { if (pointer === 'mouse') setNoticeMenu(true); });
      group.addEventListener('focusout', event => {
        if (!group.contains(event.relatedTarget)) setNoticeMenu(false);
      });
      group.addEventListener('keydown', event => {
        if (event.key !== 'ArrowDown') return;
        event.preventDefault();
        setNoticeMenu(true);
        list.querySelector('a')?.focus();
      });
      all.addEventListener('click', event => {
        if (pointer === 'mouse' || !list.hidden) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        setNoticeMenu(true);
      }, true);
      return group;
    }

    // 友情链接：学院的其他站点，在新标签页打开。和通知公告一样移入展开；点一下把它固定住或收起。
    const friendLinks = [['学院邮箱', 'https://mail.math.pku.edu.cn/'], ['学院官网', 'https://math.pku.edu.cn/'], ['旧内网', 'http://portal.math.pku.edu.cn/htdocs/main.php']];
    function buildLinksMenu() {
      const group = element('div', 'msa-nav__group msa-nav__group--links');
      const trigger = button('msa-nav__link', '友情链接');
      const list = element('div', 'msa-popover');
      list.id = 'msa-links-menu';
      list.hidden = true;
      trigger.setAttribute('aria-haspopup', 'true');
      trigger.setAttribute('aria-controls', list.id);
      trigger.setAttribute('aria-expanded', 'false');
      list.append(...friendLinks.map(([label, href]) => {
        const anchor = link(label, href, 'msa-popover__item');
        anchor.target = '_blank';
        anchor.rel = 'noopener noreferrer';
        anchor.addEventListener('click', () => setLinksMenu(false));
        return anchor;
      }));
      group.append(trigger, list);
      group.addEventListener('pointerenter', event => {
        if (event.pointerType !== 'mouse' || !list.hidden) return;
        setLinksMenu(true);
        group.dataset.hover = 'true';
      });
      group.addEventListener('pointerleave', event => {
        if (event.pointerType === 'mouse' && group.dataset.hover) setLinksMenu(false);
      });
      trigger.addEventListener('click', () => {
        if (group.dataset.hover && !list.hidden) delete group.dataset.hover;
        else setLinksMenu(list.hidden);
      });
      group.addEventListener('focusout', event => {
        if (event.relatedTarget && !group.contains(event.relatedTarget)) setLinksMenu(false);
      });
      return group;
    }

    function setLinksMenu(open) {
      const list = shell?.querySelector('#msa-links-menu');
      if (!list || list.hidden === !open) return;
      if (open) { closeAccount(); setNoticeMenu(false); closeSwitcher(); }
      list.hidden = !open;
      list.previousElementSibling.setAttribute('aria-expanded', String(open));
      if (!open) delete list.parentElement.dataset.hover;
    }

    function setNoticeMenu(open) {
      const list = shell?.querySelector('#msa-notice-menu');
      if (!list || list.hidden === !open) return;
      if (open) { closeAccount(); closeSwitcher(); }
      list.hidden = !open;
      if (open) setLinksMenu(false);
      part('.msa-nav__group > a').setAttribute('aria-expanded', String(open));
    }

    function buildAccount() {
      const account = element('div', 'msa-account');
      account.hidden = true;
      const trigger = button('msa-account__trigger');
      const menu = element('div', 'msa-popover');
      menu.id = 'msa-account-menu';
      menu.hidden = true;
      trigger.setAttribute('aria-controls', menu.id);
      trigger.setAttribute('aria-expanded', 'false');
      // 姓名前面一个人像图标。
      const avatar = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      avatar.setAttribute('viewBox', '0 0 20 20');
      avatar.setAttribute('aria-hidden', 'true');
      avatar.classList.add('msa-account__icon');
      for (const [tag, attrs] of [['circle', { cx: 10, cy: 7.2, r: 3.2 }], ['path', { d: 'M3.8 16.6c.9-2.9 3.3-4.4 6.2-4.4s5.3 1.5 6.2 4.4' }]]) {
        const shape = document.createElementNS('http://www.w3.org/2000/svg', tag);
        for (const [name, value] of Object.entries(attrs)) shape.setAttribute(name, value);
        avatar.append(shape);
      }
      trigger.append(avatar, element('span', 'msa-account__name'));
      const show = open => {
        menu.hidden = !open;
        trigger.setAttribute('aria-expanded', String(open));
      };
      // 鼠标移入展开，移出收起；点击（含触屏和键盘）把菜单固定住或收起。
      // 展开前稍等一下：账户菜单正下方是目录行右侧的切换，鼠标只是路过时不该弹出来把它盖住。
      let intent;
      account.addEventListener('pointerenter', event => {
        if (event.pointerType !== 'mouse' || accountActions.has('登录') || !menu.hidden) return;
        clearTimeout(intent);
        intent = setTimeout(() => {
          if (!menu.hidden || !account.matches(':hover')) return;
          setNoticeMenu(false);
          closeSwitcher();
          account.dataset.hover = 'true';
          show(true);
        }, 120);
      });
      account.addEventListener('pointerleave', event => {
        clearTimeout(intent);
        if (event.pointerType === 'mouse' && account.dataset.hover) closeAccount();
      });
      trigger.addEventListener('click', () => {
        if (accountActions.has('登录')) { accountActions.get('登录').click(); return; }
        setNoticeMenu(false);
        if (account.dataset.hover && !menu.hidden) delete account.dataset.hover;
        else show(menu.hidden);
      });
      account.append(trigger, menu);
      return account;
    }

    function closeAccount(restoreFocus = false) {
      const menu = shell?.querySelector('#msa-account-menu');
      if (!menu || menu.hidden) return;
      const trigger = part('.msa-account__trigger');
      delete menu.parentElement.dataset.hover;
      menu.hidden = true;
      trigger.setAttribute('aria-expanded', 'false');
      if (restoreFocus) trigger.focus();
    }

    function closeMenus() {
      closeAccount();
      setNoticeMenu(false);
      setLinksMenu(false);
      closeSwitcher();
    }

    // 目录行右侧的切换菜单同一时间只开一个。
    let openSwitcher;
    let switcherQuiet = 0;
    function closeSwitcher(restoreFocus = false) {
      const close = openSwitcher;
      openSwitcher = undefined;
      close?.(restoreFocus);
    }

    // 页面标题区，放在内容卡片里：一行目录（上级可点）接当前标题，右侧是说明、一个可选操作和同级页面的切换。
    // crumbs 为 [{ label, href?, action }]，从远到近，最后一项是直接上级。
    // 切换菜单和页头的通知公告、账户菜单一个逻辑：鼠标移入展开、移出收起，点击把它固定住或收起；它带下箭头。
    function createPageHead(className = '') {
      const node = element('div', `msa-pagehead ${className}`.trim());
      const trail = element('div', 'msa-pagehead__trail');
      const crumbs = element('nav', 'msa-crumbs');
      crumbs.setAttribute('aria-label', '所在位置');
      crumbs.hidden = true;
      const title = element('h1', 'msa-pagehead__title');
      title.tabIndex = -1;
      const info = element('div', 'msa-pagehead__info');
      const meta = element('p', 'msa-pagehead__meta');
      meta.setAttribute('role', 'status');
      meta.hidden = true;
      const actions = element('div', 'msa-pagehead__actions');
      actions.hidden = true;
      const switcher = element('div', 'msa-switch');
      switcher.hidden = true;
      const trigger = button('msa-switch__trigger');
      const menu = element('div', 'msa-popover msa-switch__menu');
      menu.hidden = true;
      menu.setAttribute('role', 'menu');
      trigger.setAttribute('aria-haspopup', 'true');
      trigger.setAttribute('aria-expanded', 'false');
      trigger.append(element('span', 'msa-switch__label'));
      switcher.append(trigger, menu);
      const show = (open, restoreFocus = false) => {
        if (menu.hidden === !open) return;
        if (open) {
          closeMenus();
          openSwitcher = restore => show(false, restore);
        } else openSwitcher = undefined;
        menu.hidden = !open;
        trigger.setAttribute('aria-expanded', String(open));
        if (!open) {
          delete switcher.dataset.hover;
          if (restoreFocus) trigger.focus();
        }
      };
      // 移出后稍等一下再收起：鼠标从按钮移到菜单要经过一条缝，路径稍微偏一点也不该收起。
      let leaving;
      let inside = false;
      switcher.addEventListener('pointerenter', event => {
        clearTimeout(leaving);
        inside = true;
        // 刚选完一项时菜单所在的区域可能重画，新的按钮正好在鼠标下面，这时不该又弹出来。
        if (event.pointerType !== 'mouse' || !menu.hidden || Date.now() < switcherQuiet) return;
        show(true);
        switcher.dataset.hover = 'true';
      });
      // 选完一项后菜单收起，鼠标可能一直没离开过这个按钮，等不到下一次「移入」。
      // 所以在按钮上移动时，只要菜单是收起的、也不是刚被点击收起的，就展开。
      let dismissed = false;
      switcher.addEventListener('pointermove', event => {
        if (event.pointerType !== 'mouse' || !menu.hidden || dismissed || Date.now() < switcherQuiet) return;
        show(true);
        switcher.dataset.hover = 'true';
      });
      switcher.addEventListener('pointerleave', event => {
        inside = false;
        dismissed = false;
        if (event.pointerType !== 'mouse' || !switcher.dataset.hover) return;
        clearTimeout(leaving);
        leaving = setTimeout(() => { if (switcher.dataset.hover && !inside) show(false); }, 300);
      });
      trigger.addEventListener('click', () => {
        if (switcher.dataset.hover && !menu.hidden) delete switcher.dataset.hover;
        else {
          // 点按钮把菜单收起后，鼠标不离开就不再自动展开。
          dismissed = !menu.hidden;
          show(menu.hidden);
        }
      });
      switcher.addEventListener('focusout', event => {
        if (event.relatedTarget && !switcher.contains(event.relatedTarget)) show(false);
      });
      switcher.addEventListener('keydown', event => {
        if (event.key !== 'ArrowDown') return;
        event.preventDefault();
        show(true);
        menu.querySelector('.msa-popover__item')?.focus();
      });
      trail.append(crumbs, title);
      info.append(meta, actions, switcher);
      node.append(trail, info);
      let key = '[]';
      let handlers = [];
      let switchKey = '[]';
      let switchHandlers = [];
      return {
        node,
        title,
        set({ title: text, crumbs: list = [] }) {
          setText(title, text);
          handlers = list.map(crumb => crumb.action);
          const next = JSON.stringify(list.map(crumb => [crumb.label, crumb.href ?? null]));
          if (next === key) return;
          key = next;
          crumbs.replaceChildren(...list.map((crumb, index) => {
            const control = crumb.href ? link(crumb.label, crumb.href, 'msa-crumb') : button('msa-crumb', crumb.label);
            if (index === list.length - 1) control.classList.add('msa-pagehead__back');
            control.addEventListener('click', event => handlers[index]?.(event));
            return control;
          }));
          crumbs.hidden = !list.length;
        },
        meta(message) {
          setText(meta, message);
          meta.hidden = !message;
        },
        action(control) {
          if (actions.firstChild !== (control ?? null)) actions.replaceChildren(...(control ? [control] : []));
          actions.hidden = !control;
        },
        // options 为 [{ label, current?, group?, href?, action }]；默认不足两项时不显示，least 可以放宽到一项。
        switcher(options = [], label, least = 2) {
          const list = options.length >= least ? options : [];
          switchHandlers = list.map(option => option.action);
          const next = JSON.stringify([label ?? null, ...list.map(option => [option.label, option.group ?? '', Boolean(option.current), option.href ?? null])]);
          if (next === switchKey) return;
          switchKey = next;
          show(false);
          switcher.hidden = !list.length;
          setText(trigger.firstChild, label ?? list.find(option => option.current)?.label ?? '切换页面');
          const grouped = new Set(list.map(option => option.group ?? '')).size > 1;
          let group = '';
          menu.replaceChildren(...list.flatMap((option, index) => {
            const control = option.href ? link(option.label, option.href, 'msa-popover__item') : button('msa-popover__item', option.label);
            control.setAttribute('role', 'menuitem');
            if (option.current) control.setAttribute('aria-current', 'page');
            control.addEventListener('click', event => {
              switcherQuiet = Date.now() + 300;
              show(false);
              switchHandlers[index]?.(event);
            });
            const label = grouped && option.group && option.group !== group ? [element('p', 'msa-popover__group', option.group)] : [];
            group = option.group ?? '';
            return [...label, control];
          }));
        },
      };
    }

    // 搜索结果等提示：通知列表和业务页写在各自的标题区，首页写在栅格顶部的一行。
    function setStatus(message) {
      if (nativePage) { (nativePage.wb?.head ?? nativePage.head)?.meta(message); return; }
      if (board) { board.head.meta(message); return; }
      if (!home) return;
      if (!homeNote?.isConnected) {
        if (!message) return;
        homeNote = element('p', 'msa-card msa-note');
        homeNote.setAttribute('role', 'status');
        home.prepend(homeNote);
      }
      setText(homeNote, message);
      homeNote.hidden = !message;
    }

    function setSearch(scope, placeholder, available = true, initial = '') {
      const search = part('.msa-search');
      const input = search.querySelector('input');
      if (searchScope !== scope) input.value = searchQueries.get(scope) ?? initial;
      searchScope = scope;
      search.hidden = !available;
      input.placeholder = placeholder;
      input.setAttribute('aria-label', placeholder);
    }

    function syncNavigation(activeView, picked = false) {
      shell.querySelectorAll('[data-view]').forEach(action => {
        if (action.dataset.view === activeView && (!picked || activeView !== 'home')) action.setAttribute('aria-current', 'page');
        else action.removeAttribute('aria-current');
      });
      part('.msa-nav__group').classList.toggle('is-current', Boolean(picked) || Object.hasOwn(boards, activeView));
      const entry = part('[data-nav="workbench"]');
      const inWorkbench = Boolean(nativePage && workbenchPath
        && (nativePage.path === workbenchPath || isWorkbenchChild(nativePage.path) || nativePage.destination));
      entry.hidden = !(workbenchEntry || workbenchPath);
      if (inWorkbench) entry.setAttribute('aria-current', 'page');
      else entry.removeAttribute('aria-current');
    }

    /* ---------- 账户 ---------- */
    function syncAccount() {
      const root = home || nativePage.root;
      const welcomeActions = [...root.querySelectorAll('.welcome-actions a, .welcome-actions button, .welcome-actions .welcome-action-btn')];
      for (const action of nativePage?.welcome?.querySelectorAll(actionElements) ?? []) {
        if (accountLabels.has(actionLabel(action))) welcomeActions.push(action);
      }
      const native = new Map();
      for (const action of welcomeActions) {
        const label = actionLabel(action);
        if (label) native.set(label, action);
      }
      if (nativePage) {
        const controls = welcomeActions.filter(action => actionLabel(action));
        for (const header of nativePage.app.querySelectorAll(nativeHeaders)) {
          if (shell.contains(header)) continue;
          for (const action of header.querySelectorAll('a, button, [role="button"]')) {
            const label = actionLabel(action);
            if (accountLabels.has(label)) { native.set(label, action); controls.push(action); }
            else if (label === '返回首页' || (header.matches(moduleHeaders) && nativePage.previous
              && /^(?:返回上级|返回上一级)$/.test(label))) controls.push(action);
          }
        }
        const names = controls.length ? [...nativePage.app.querySelectorAll('.app-header .user-name, .site-header .user-name, .workbench-header .user-name')] : [];
        setNativeClasses(nativePage.app, 'msa-x-control', [...controls, ...names]);
      }
      // 工作台是导航项，不放进账户菜单。
      workbenchEntry = native.get('工作台') || nativeWorkbench();
      native.delete('工作台');
      home?.classList.toggle('msa-home--account', native.size > 0);
      if (nativePage) {
        // 个人中心自己的侧栏里有退出登录；其他没有账户控件的业务页至少保留个人中心入口。
        const logout = [...nativePage.app.querySelectorAll('.me-menu .el-menu-item')].find(item => actionLabel(item) === '退出登录');
        if (logout && !native.has('退出登录')) native.set('退出登录', logout);
        if (!native.has('个人中心') && !native.has('登录')
          && siteRouter()?.getRoutes?.().some(record => record.path === '/me')) {
          native.set('个人中心', { click: () => openNativePath('/me') });
        }
      }
      if (native.has('退出登录') || native.has('个人中心')) native.delete('登录');

      const account = part('.msa-account');
      const trigger = part('.msa-account__trigger');
      const menu = part('#msa-account-menu');
      const greeting = cleanTitle((nativePage?.greeting || root.querySelector('.welcome-title'))?.textContent);
      const name = greeting.match(/^欢迎(?:回来|您)?[\s，,:：]+(.+?)(?:同学)?[！!]?$/)?.[1].trim()
        || cleanTitle(nativePage?.app.querySelector('.app-header .user-name, .site-header .user-name, .workbench-header .user-name')?.textContent);
      const guest = native.has('登录');
      if (guest) accountName = '';
      else if (name && name !== accountName) {
        accountName = name;
        // 业务页上读不到姓名，记下来供刷新后使用。
        store?.set('name', name);
      }
      setText(part('.msa-account__name'), guest ? '登录' : accountName || '账户');
      account.hidden = !native.size;
      trigger.classList.toggle('msa-account__trigger--login', guest);

      // 账户菜单只有个人中心和退出登录；原站页头里的其他入口（旧内网、学院邮箱等）不放进来。
      const items = ['个人中心', 'Art 设置', '退出登录'].filter(key => key === 'Art 设置' ? !guest : native.has(key));
      const key = JSON.stringify(items);
      accountActions = native;
      if (guest) {
        closeAccount();
        trigger.removeAttribute('aria-expanded');
        trigger.removeAttribute('aria-controls');
      } else if (!trigger.hasAttribute('aria-controls')) {
        trigger.setAttribute('aria-controls', menu.id);
        trigger.setAttribute('aria-expanded', 'false');
      }
      if (menu.dataset.items === key) return;
      closeAccount();
      menu.dataset.items = key;
      menu.replaceChildren(...items.map(item => {
        const action = button(`msa-popover__item${item === '退出登录' ? ' msa-popover__item--danger' : ''}`, item);
        action.addEventListener('click', () => {
          closeAccount(true);
          if (item === 'Art 设置') openSettings();
          else accountActions.get(item)?.click();
        });
        return action;
      }));
    }

    /* ---------- Art 设置 ---------- */
    // 账户菜单里的「Art 设置」：一个弹窗，里面是脚本自己的几个开关，改了马上生效（注明刷新生效的除外）。
    const options = [
      { key: 'seminars', title: '首页显示学术报告', note: '从学院官网读取近期的学术报告，放在首页右列。' },
      { key: 'quietConsole', title: '静音调试日志', note: '不显示原站打在控制台里的调试信息。刷新后生效。' },
    ];
    const optionOn = key => store?.get(key) !== false;
    // 显示区域宽度：内容最宽多少像素（800–2000），默认 1120。
    const pageMax = () => {
      const value = Number(store?.get('pageMax'));
      return value >= 800 && value <= 2000 ? value : 1120;
    };
    function applyPageWidth() {
      const value = pageMax();
      const style = document.documentElement.style;
      if (value !== 1120) style.setProperty('--msa-page-max', `${value}px`);
      else style.removeProperty('--msa-page-max');
    }
    let settings;
    function closeSettings() {
      if (!settings) return;
      settings.wrap.remove();
      settings.restore?.focus?.({ preventScroll: true });
      settings = undefined;
    }
    function openSettings() {
      closeSettings();
      const wrap = element('div', 'msa-dialog-wrap');
      const dialog = element('div', 'msa-dialog');
      dialog.setAttribute('role', 'dialog');
      dialog.setAttribute('aria-modal', 'true');
      dialog.setAttribute('aria-labelledby', 'msa-settings-title');
      const head = element('header', 'msa-dialog__head');
      const title = element('h2', 'msa-dialog__title', 'Art 设置');
      title.id = 'msa-settings-title';
      const close = button('msa-dialog__close', '×');
      close.setAttribute('aria-label', '关闭');
      close.addEventListener('click', closeSettings);
      head.append(title, close);
      const body = element('div', 'msa-dialog__body');
      // 显示区域宽度：一条滑杆，右边是当前的像素数。
      const width = element('div', 'msa-setting msa-setting--stack');
      const widthText = element('div', 'msa-setting__text');
      const widthName = element('span', 'msa-setting__title', '显示区域宽度');
      widthName.id = 'msa-setting-pageMax';
      widthText.append(widthName, element('span', 'msa-setting__note', '内容最宽多少像素。窗口比它窄时，内容随窗口变窄。'));
      const widthRow = element('div', 'msa-range');
      const slider = element('input');
      slider.type = 'range';
      slider.min = '800';
      slider.max = '2000';
      slider.step = '20';
      slider.setAttribute('aria-labelledby', widthName.id);
      const shown = element('output', 'msa-range__value');
      const showWidth = () => {
        const value = pageMax();
        slider.value = String(value);
        // 滑杆左边已经走过的一段涂成北大红。
        slider.style.setProperty('--msa-fill', `${(value - 800) / 1200 * 100}%`);
        setText(shown, `${value} 像素`);
      };
      slider.addEventListener('input', () => {
        store?.set('pageMax', Number(slider.value));
        applyPageWidth();
        showWidth();
        sync();
      });
      widthRow.append(slider, shown);
      width.append(widthText, widthRow);
      showWidth();
      body.append(width);
      body.append(...options.map(option => {
        const row = element('div', 'msa-setting');
        const text = element('div', 'msa-setting__text');
        const name = element('span', 'msa-setting__title', option.title);
        name.id = `msa-setting-${option.key}`;
        text.append(name, element('span', 'msa-setting__note', option.note));
        const toggle = button('msa-toggle', '');
        toggle.setAttribute('role', 'switch');
        toggle.setAttribute('aria-labelledby', name.id);
        toggle.setAttribute('aria-checked', String(optionOn(option.key)));
        toggle.addEventListener('click', () => {
          const on = !optionOn(option.key);
          store?.set(option.key, on);
          toggle.setAttribute('aria-checked', String(on));
          if (option.key === 'seminars' && !on) home?.querySelector('.msa-seminars')?.remove();
          sync();
        });
        row.append(text, toggle);
        return row;
      }));
      const foot = element('footer', 'msa-dialog__foot');
      const actions = element('span', 'msa-dialog__actions');
      if (disable) {
        const off = button('msa-link msa-link--quiet', '停用美化');
        off.title = '回到原站的样子。之后要重新启用，用油猴菜单里的「启用美化」。';
        off.addEventListener('click', () => {
          if (!confirm('停用后页面回到原站的样子，这个设置入口也会消失。\n要重新启用，请用油猴菜单里的「启用美化」。\n\n确定停用吗？')) return;
          closeSettings();
          disable();
        });
        actions.append(off);
      }
      const done = button('msa-pager__button', '完成');
      done.addEventListener('click', closeSettings);
      actions.append(done);
      foot.append(actions);
      dialog.append(head, body, foot);
      wrap.append(dialog);
      wrap.addEventListener('pointerdown', event => { if (event.target === wrap) closeSettings(); });
      wrap.addEventListener('keydown', event => {
        if (event.key === 'Escape') { event.stopPropagation(); closeSettings(); return; }
        if (event.key !== 'Tab') return;
        // 焦点留在弹窗里。
        const stops = [...dialog.querySelectorAll('button:not([hidden]), input')];
        const first = stops[0], last = stops[stops.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      });
      settings = { wrap, restore: part('.msa-account__trigger') };
      document.body.append(wrap);
      body.querySelector('input, .msa-toggle')?.focus({ preventScroll: true });
    }

    /* ---------- 搜索 ---------- */
    function filterResults(rows, query) {
      let count = 0;
      for (const row of rows) {
        const matches = row.textContent.toLowerCase().includes(query);
        row.classList.toggle('msa-hidden', !matches);
        if (matches) count++;
      }
      return count;
    }

    function updateSearch() {
      if (!shell) return;
      const query = part('.msa-search input').value.trim().toLowerCase();
      const view = currentView();
      if (nativePage) {
        if (nativePage.wb) filterWorkbench(query);
        else if (!nativePage.search) {
          const count = filterResults(nativePage.rows, query);
          setStatus(query ? `找到 ${count} 项结果` : '');
        }
        return;
      }
      if (board) { paginateBoard(query); return; }
      if (!home) return;
      // 搜索时各栏目改为通栏排列，避免一列被筛空后留白。
      home.classList.toggle('msa-home--searching', view === 'home' && Boolean(query));
      const serviceCount = filterResults(home.querySelectorAll('.services-card .service-item'), query);
      home.querySelector('.services-card')?.classList.toggle('msa-hidden', Boolean(query) && !serviceCount);
      const todoCount = filterResults(home.querySelectorAll(todoItems), query);
      home.querySelector(':scope > .msa-todos, .todo-section:not(.msa-x-tasks)')?.classList.toggle('msa-hidden', Boolean(query) && !todoCount);
      let noticeCount = 0;
      let seminarCount = 0;
      for (const section of home.querySelectorAll('.notice-section')) {
        const heading = section.querySelector('.card-header-title')?.textContent ?? '';
        let count = 0;
        if (section.classList.contains('msa-seminars')) {
          for (const item of section.querySelectorAll('.msa-seminar')) {
            const matches = (item.textContent + ' ' + heading).toLowerCase().includes(query);
            item.classList.toggle('msa-hidden', !matches);
            if (matches) count++;
          }
          seminarCount = count;
        } else {
          [...section.querySelectorAll('.notice-item-student')].forEach((card, index) => {
            const title = card.querySelector('.notice-title-text')?.textContent ?? '';
            const matches = (title + ' ' + heading).toLowerCase().includes(query);
            // 没有搜索词时每个栏目只显示最近 6 条。
            card.classList.toggle('msa-hidden', query ? !matches : index >= 6);
            if (matches) count++;
          });
          noticeCount += count;
        }
        section.classList.toggle('msa-hidden', Boolean(query) && !count);
      }
      setStatus(query ? `找到 ${noticeCount} 条通知、${seminarCount} 场报告、${serviceCount} 项服务${todoCount ? `、${todoCount} 项待办` : ''}` : '');
      layoutHome();
    }

    // 每列按实际高度依次摆放。等字体或异步内容改变尺寸时，ResizeObserver 会重新排版。
    function layoutHome() {
      if (!home || !homeLayout) return;
      const cards = new Set(home.querySelectorAll('[data-msa-section], .msa-note, .welcome-banner'));
      for (const card of homeCards) if (!cards.has(card)) homeLayout.unobserve(card);
      for (const card of cards) if (!homeCards.has(card)) homeLayout.observe(card);
      homeCards = cards;
      if (home.matches('.msa-home--board, .msa-home--detail')) return;
      const gap = Math.round(parseFloat(getComputedStyle(home).columnGap)) || 0;
      const rows = [1, 1];
      const visible = [...cards].map(card => {
        const style = getComputedStyle(card);
        // 高度按内容算（各子块的高度相加），不直接量卡片：卡片的高度可能正被上一次排版留给它的行数压着。
        const edge = ['borderTopWidth', 'borderBottomWidth', 'paddingTop', 'paddingBottom'].reduce((sum, key) => sum + parseFloat(style[key]), 0);
        const inner = [...card.children].reduce((sum, child) => {
          const box = getComputedStyle(child);
          if (box.display === 'none' || box.position === 'absolute' || box.position === 'fixed') return sum;
          return sum + child.getBoundingClientRect().height + parseFloat(box.marginTop) + parseFloat(box.marginBottom);
        }, 0);
        const shown = card.getBoundingClientRect().height;
        return { card, height: shown ? Math.ceil(Math.max(edge + inner, card.children.length ? 0 : shown)) : 0, column: style.gridColumnStart, order: Number(style.order) };
      }).filter(card => card.height).sort((first, second) => first.order - second.order);
      for (const { card, height, column } of visible) {
        const index = Number(column) - 1;
        const start = rows[index] ?? Math.max(...rows);
        const end = start + height + gap;
        if (index === 0 || index === 1) rows[index] = end;
        else rows.fill(end);
        const placement = `${start} / span ${height + gap}`;
        if (card.style.getPropertyValue('--msa-rows') !== placement) card.style.setProperty('--msa-rows', placement);
      }
    }

    /* ---------- 首页 ---------- */
    // 左列最上面的「今天」：第几周、星期几，下面一行日期和学期。周次读原站的校历，读不到时只写星期和日期。
    // 1 到 99 的中文数字：12 → 十二。
    function chineseNumber(value) {
      const digits = '零一二三四五六七八九';
      const number = Math.trunc(Number(value));
      if (!(number > 0 && number < 100)) return String(value);
      const tens = Math.floor(number / 10);
      return `${tens > 1 ? digits[tens] : ''}${tens ? '十' : ''}${number % 10 ? digits[number % 10] : ''}`;
    }

    function syncToday() {
      const now = new Date();
      const key = now.toDateString();
      let card = home.querySelector(':scope > .msa-today');
      if (card?.dataset.day === key) return;
      card?.remove();
      card = element('section', 'msa-card msa-today');
      card.dataset.msaSection = 'today';
      card.dataset.day = key;
      card.setAttribute('aria-label', '今天');
      const weekday = `星期${'日一二三四五六'[now.getDay()]}`;
      const main = element('p', 'msa-today__main', weekday);
      const note = element('p', 'msa-today__note', `${now.getFullYear()} 年 ${now.getMonth() + 1} 月 ${now.getDate()} 日`);
      card.append(main, note);
      home.prepend(card);
      noticeApi.getTeachingWeek?.().then(info => {
        if (!info || !card.isConnected) return;
        if (info.inTerm && info.week) main.replaceChildren(element('strong', '', `第${chineseNumber(info.week)}周`), weekday);
        setText(note, [note.textContent, info.inTerm ? info.semester : '不在教学周内'].filter(Boolean).join(' · '));
        schedule();
      }).catch(() => {});
    }

    function findNotice(notices, { title, time, category }) {
      const candidates = notices.filter(notice => {
        const published = cleanTime(notice.publishTime || notice.createTime);
        if (!published) return false;
        const precision = Math.min(time.length, published.length);
        return cleanTitle(notice.title) === title && time.slice(0, precision) === published.slice(0, precision)
          && String(notice.category).split(',').some(value => value.trim() === category);
      });
      return candidates.length === 1 ? candidates[0] : undefined;
    }

    // 栅格位置由 data-msa-section 决定，见 40-home.css。
    function tagSections() {
      const tag = (node, key) => { if (node && node.dataset.msaSection !== key) node.dataset.msaSection = key; };
      for (const section of home.querySelectorAll('.notice-section')) {
        const key = section.classList.contains('msa-seminars') ? 'seminars'
          : sectionKeys[cleanTitle(section.querySelector('.card-header-title')?.textContent)];
        if (key) tag(section, key);
      }
      tag(home.querySelector('.services-card'), 'services');
      const tasks = home.querySelector('.todo-section');
      if (tasks?.classList.contains('msa-x-tasks')) tasks.removeAttribute('data-msa-section');
      else tag(tasks, 'tasks');
    }

    function decorateNotices() {
      for (const section of home.querySelectorAll('.notice-section')) {
        const title = section.querySelector('.card-header-title');
        const name = cleanTitle(title?.textContent);
        const category = categories[name];
        if (!category) continue;
        const view = Object.keys(boards).find(key => boards[key] === name) || 'notices';
        const header = title.closest('.el-card__header') || title.parentElement;
        const more = [...header.querySelectorAll('a, button, [role="button"], .el-link, [class*="more"]')]
          .filter(action => !action.classList.contains('msa-more')
            && noticeMoreLabel.test(actionLabel(action) || action.getAttribute('aria-label') || action.getAttribute('title') || ''));
        for (const action of more) action.classList.add('msa-x-more');
        if (!header.querySelector('.msa-more')) {
          const all = viewLink(view, 'msa-more');
          all.textContent = '查看全部';
          if (more.length) more[0].after(all);
          else title.after(all);
        }
        for (const card of section.querySelectorAll('.notice-item-student')) {
          const titleNode = card.querySelector('.notice-title-text');
          const noticeTitle = cleanTitle(titleNode?.textContent);
          const time = cleanTime(card.querySelector('.notice-date')?.textContent);
          // 读不出标题或时间的行保持原站的样子。
          if (!noticeTitle || !time) { card.classList.add('msa-rawrow'); continue; }
          card.classList.remove('msa-rawrow');
          const listed = findNotice(noticeIndex, { title: noticeTitle, time, category });
          const picked = { id: card.dataset.noticeId || card.dataset.id || listed?.id, title: noticeTitle, time, category };
          const url = pageUrl(picked);
          let anchor = titleNode.parentElement.querySelector('.msa-row__link');
          if (!anchor) {
            anchor = link(noticeTitle, url, 'msa-row__link');
            titleNode.after(anchor);
          }
          setText(anchor, noticeTitle);
          if (anchor.href !== url.href) anchor.href = url;
          // 标题只占一行，放不下的用省略号，完整标题放在悬停提示里。
          if (anchor.title !== noticeTitle) anchor.title = noticeTitle;
          // 首页只显示日期，原站带时分秒的时间隐藏。
          let date = anchor.nextElementSibling;
          if (!date?.classList.contains('msa-row__date')) {
            date = element('time', 'msa-row__date');
            anchor.after(date);
          }
          setText(date, time.slice(0, 10));
          card.classList.add('msa-row');
        }
      }
    }

    function openNotice(event, anchor) {
      if (!normalClick(event)) return;
      savedScroll = { from: location.href, detail: anchor.href, top: scroller().scrollTop, anchor };
      navigateLink(event, new URL(anchor.href));
    }

    function restoreNoticePosition(links = []) {
      if (savedScroll?.from !== location.href) return;
      const { anchor, top, detail } = savedScroll;
      savedScroll = undefined;
      scroller().scrollTop = top;
      (anchor.isConnected ? anchor : [...links].find(item => item.href === detail))?.focus({ preventScroll: true });
    }

    /* ---------- 通知列表 ---------- */
    function closeBoard() {
      boardRequest?.abort();
      boardRequest = undefined;
      board?.page.remove();
      board = undefined;
    }

    // 某个栏目里的通知，新的在前。列表和正文的上一条、下一条用同一个顺序。
    function boardList(notices, view) {
      const category = categories[boards[view]];
      const knownCategories = Object.values(categories);
      const list = notices.filter(notice => notice.id != null && cleanTitle(notice.title) && String(notice.category).split(',')
        .some(value => category ? value.trim() === category : knownCategories.includes(value.trim())));
      return list.sort((first, second) => (cleanTime(second.publishTime || second.createTime) || '')
        .localeCompare(cleanTime(first.publishTime || first.createTime) || ''));
    }

    // 翻页最右侧的「跳转到 _」。填页码后按回车或离开输入框就跳；超出范围的收到头尾。
    function pagerJump(go) {
      const jump = element('label', 'msa-pager__jump');
      const input = element('input');
      input.type = 'number';
      input.min = '1';
      input.inputMode = 'numeric';
      input.setAttribute('aria-label', '跳转到第几页');
      jump.append('跳转到', input);
      const apply = () => {
        const wanted = Math.round(Number(input.value));
        const last = Number(input.max) || 1;
        input.value = '';
        if (wanted >= 1) go(Math.min(wanted, last));
      };
      input.addEventListener('change', apply);
      input.addEventListener('keydown', event => {
        if (event.key === 'Enter') { event.preventDefault(); input.blur(); }
      });
      return { node: jump, limit(pages) { input.max = String(pages); } };
    }

    function renderBoard(view) {
      closeBoard();
      const page = element('section', 'msa-card msa-board');
      const status = element('p', 'msa-status');
      const rows = element('ul', 'msa-list');
      status.setAttribute('role', 'status');
      page.setAttribute('aria-label', boards[view]);
      const head = createPageHead();
      // 栏目在页头「通知公告」的下拉里切换，这里的目录只标明当前是哪一个。
      const all = pageUrl(null, 'notices');
      head.set({ title: boards[view], crumbs: [{ label: '通知公告', href: all.href, action: event => navigateLink(event, all) }] });
      const pager = element('nav', 'msa-pager');
      pager.setAttribute('aria-label', '分页');
      pager.hidden = true;
      const turn = (label, step) => {
        const control = button('msa-pager__button', label);
        control.addEventListener('click', () => {
          boardPage.index += step;
          updateSearch();
          scroller().scrollTop = 0;
        });
        return control;
      };
      const jump = pagerJump(number => {
        boardPage.index = number - 1;
        updateSearch();
        scroller().scrollTop = 0;
      });
      pager.append(turn('上一页', -1), element('span', 'msa-pager__label'), turn('下一页', 1), jump.node);
      page.append(head.node, status, rows, pager);
      home.append(page);
      const current = { view, page, head, pager, jump, ready: false };
      board = current;
      head.title.focus({ preventScroll: true });

      async function load() {
        const request = new AbortController();
        boardRequest = request;
        status.textContent = '正在加载通知…';
        status.hidden = false;
        try {
          const notices = await (noticeApi.listBoardNotices?.(request.signal) ?? noticeApi.listNotices());
          if (board !== current || request.signal.aborted) return;
          boardNotices = notices;
          const list = boardList(notices, view);
          for (const notice of list) {
            const row = element('li', 'msa-row');
            const anchor = link(notice.title, pageUrl({ id: notice.id }, view), 'msa-row__link');
            const date = cleanTime(notice.publishTime || notice.createTime);
            anchor.addEventListener('click', event => openNotice(event, anchor));
            anchor.title = notice.title;
            row.append(anchor);
            if (date) {
              const time = element('time', 'msa-row__date', date.slice(0, 10));
              time.dateTime = date.replace(' ', 'T');
              row.append(time);
            }
            rows.append(row);
          }
          status.hidden = true;
          current.ready = true;
          // 一页放得下多少行，用来决定每页条数。标题有长有短，行高取前面若干行的平均值。
          const first = rows.firstElementChild?.getBoundingClientRect();
          const heights = [...rows.children].slice(0, 30).map(row => row.getBoundingClientRect().height).filter(Boolean);
          current.rowHeight = heights.length ? heights.reduce((sum, height) => sum + height, 0) / heights.length : 44;
          current.listTop = first ? first.top + scroller().scrollTop : 0;
          updateSearch();
          restoreNoticePosition(rows.querySelectorAll('.msa-row__link'));
        } catch {
          if (board !== current || request.signal.aborted) return;
          status.textContent = '暂时无法加载通知。';
          const retry = button('msa-link', '重试');
          retry.addEventListener('click', load);
          status.append(retry);
        }
      }
      load();
    }

    // 每页条数取 15 和「一屏能放下的条数」中较大的一个。窗口够宽时列表分两列，先排满左列再排右列。
    function paginateBoard(query) {
      if (!board.ready) { board.head.meta(''); return; }
      const rows = [...board.page.querySelectorAll('.msa-row')];
      const matched = rows.filter(row => row.textContent.toLowerCase().includes(query));
      const columns = wideBoard.matches ? 2 : 1;
      const size = Math.max(15, Math.floor((innerHeight - board.listTop - 72) / board.rowHeight) * columns);
      const pages = Math.max(1, Math.ceil(matched.length / size));
      board.jump.limit(pages);
      // 列表区按一整页的高度留位置：最后一页或条数少的栏目，卡片也和满页时一样大。
      board.page.querySelector('.msa-list').style.minHeight = `${Math.round(Math.ceil(size / columns) * board.rowHeight)}px`;
      if (boardPage.view !== board.view || boardPage.query !== query) boardPage = { view: board.view, query, index: 0 };
      boardPage.index = Math.max(0, Math.min(boardPage.index, pages - 1));
      const visible = matched.slice(boardPage.index * size, (boardPage.index + 1) * size);
      const shown = new Set(visible);
      for (const row of rows) row.classList.toggle('msa-hidden', !shown.has(row));
      // 行在两列里的位置写成变量，只有两列的版式用到。
      const half = Math.ceil(visible.length / 2);
      visible.forEach((row, index) => {
        row.style.setProperty('--msa-list-row', String(index < half ? index + 1 : index - half + 1));
        row.style.setProperty('--msa-list-col', index < half ? '1' : '2');
      });
      const [previous, label, next] = board.pager.children;
      board.pager.hidden = pages < 2;
      previous.disabled = boardPage.index === 0;
      next.disabled = boardPage.index >= pages - 1;
      setText(label, `第 ${boardPage.index + 1} / ${pages} 页`);
      const count = matched.length;
      board.head.meta(query ? (count ? `找到 ${count} 条通知` : '没有匹配的通知') : (count ? `共 ${count} 条通知` : '暂无通知'));
    }

    /* ---------- 公告正文 ---------- */
    function renderArticle(picked, key, view) {
      article?.remove();
      articleKey = key;
      const page = element('article', 'msa-card msa-article');
      article = page;
      const backUrl = pageUrl(null, view);
      // 目录是「通知公告 / 栏目 / 正文」。从列表点进来的，栏目回到原来的列表和位置；从首页点进来的回到公告所在的栏目。
      const parentCrumbs = category => {
        const target = view !== 'home' && boards[view] ? view : legacyCategories[category] || 'notices';
        const url = pageUrl(null, target);
        const all = pageUrl(null, 'notices');
        return [{
          label: '通知公告',
          href: all.href,
          action: event => navigateLink(event, all),
        }, {
          label: boards[target],
          href: url.href,
          action: event => {
            if (view !== 'home' && savedScroll?.detail === location.href && normalClick(event)) {
              event.preventDefault();
              history.back();
            } else navigateLink(event, url);
          },
        }];
      };
      let crumbs = parentCrumbs(picked.category);
      const intro = element('header', 'msa-article__head');
      const heading = element('h2', 'msa-article__title', picked.title || '公告详情');
      const meta = element('p', 'msa-article__meta');
      intro.append(heading, meta);
      const body = element('div', 'msa-article__body');
      const status = element('p', 'msa-status', '正在加载公告…');
      status.setAttribute('role', 'status');
      const head = createPageHead();
      head.set({ title: '正文', crumbs });
      // 公告末尾的操作条：返回列表、上一条、下一条、附件。
      const bar = element('nav', 'msa-article__bar');
      bar.setAttribute('aria-label', '公告操作');
      const back = link('返回列表', crumbs[1].href, 'msa-article__nav');
      back.addEventListener('click', event => crumbs[1].action(event));
      const neighbor = label => {
        const anchor = link(label, location.href, 'msa-article__nav');
        anchor.setAttribute('aria-disabled', 'true');
        anchor.addEventListener('click', event => {
          if (anchor.getAttribute('aria-disabled') === 'true') { event.preventDefault(); return; }
          navigateLink(event, new URL(anchor.href));
        });
        return anchor;
      };
      const older = neighbor('上一条');
      const newer = neighbor('下一条');
      const filesJump = button('msa-article__nav msa-article__files');
      filesJump.hidden = true;
      bar.append(back, older, newer, filesJump);
      const setNeighbor = (anchor, notice, target) => {
        anchor.setAttribute('aria-disabled', String(!notice));
        // 不写对方的标题，悬停时能看到。
        if (!notice) { anchor.title = '没有了'; return; }
        anchor.href = pageUrl({ id: notice.id }, target);
        anchor.title = notice.title;
      };
      page.append(head.node, status, intro, body, bar);
      home.append(page);
      scroller().scrollTop = 0;
      head.title.focus({ preventScroll: true });

      async function load() {
        status.hidden = false;
        status.textContent = '正在加载公告…';
        try {
          const notice = picked.id ? (boardNotices.find(item => String(item.id) === picked.id) ?? await noticeApi.getNotice(picked.id))
            : findNotice(await noticeApi.listNotices(), picked);
          if (!notice) throw new Error('找不到对应的公告');
          if (article !== page) return;
          const title = notice.title || '公告详情';
          const codes = String(notice.category).split(',').map(value => value.trim());
          const code = Object.values(categories).find(value => codes.includes(value));
          crumbs = parentCrumbs(code);
          head.set({ title: '正文', crumbs });
          back.href = crumbs[1].href;
          document.title = `${title} · MathSmart`;
          setText(heading, title);
          const time = cleanTime(notice.publishTime || notice.createTime);
          const category = Object.keys(categories).find(label => categories[label] === code);
          meta.replaceChildren(...[category, time && time.slice(0, 16)].filter(Boolean).map(text => element('span', '', text)));
          appendNoticeBody(body, notice.content);
          const files = getNoticeAttachments(notice.attachments);
          if (files.length) {
            const panel = renderNoticeAttachments(page, files, noticeApi.downloadAttachment);
            page.append(bar);
            setText(filesJump, `附件 ${files.length} 项`);
            filesJump.hidden = false;
            filesJump.addEventListener('click', () => {
              panel.scrollIntoView({ block: 'center' });
              panel.querySelector('button')?.focus({ preventScroll: true });
            });
          }
          status.hidden = true;
          // 上一条、下一条按所在栏目列表的顺序：上一条是列表里排在它前面（更新）的那条。
          const target = view !== 'home' && boards[view] ? view : legacyCategories[code] || 'notices';
          try {
            if (!boardNotices.length) boardNotices = await (noticeApi.listBoardNotices?.() ?? noticeApi.listNotices());
            if (article !== page) return;
            const list = boardList(boardNotices, target);
            const index = list.findIndex(item => String(item.id) === String(notice.id));
            setNeighbor(older, index > 0 ? list[index - 1] : undefined, target);
            setNeighbor(newer, index >= 0 ? list[index + 1] : undefined, target);
          } catch { /* 读不到列表时上一条、下一条保持不可用。 */ }
        } catch {
          if (article !== page) return;
          status.textContent = '暂时无法加载这条公告。';
          const retry = button('msa-link', '重试');
          retry.addEventListener('click', load);
          status.append(retry);
        }
      }
      load();
    }

    function detach() {
      if (!home) return;
      homeLayout.disconnect();
      homeLayout = undefined;
      homeCards.clear();
      for (const card of home.querySelectorAll('[data-msa-section], .msa-note, .welcome-banner')) card.style.removeProperty('--msa-rows');
      home.classList.remove('msa-home', 'msa-home--detail', 'msa-home--board', 'msa-home--services', 'msa-home--tasks', 'msa-home--account', 'msa-home--searching');
      document.documentElement.classList.remove('msa-on-home');
      shell.remove();
      closeBoard();
      home.querySelector('.msa-seminars')?.remove();
      home.querySelector(':scope > .msa-today')?.remove();
      home.querySelector(':scope > .msa-todos')?.remove();
      if (isHomePage()) document.title = homeTitle;
      article?.remove();
      home.querySelectorAll('.msa-row__link, .msa-badge, .msa-row__date, .msa-more').forEach(node => node.remove());
      for (const className of ['msa-hidden', 'msa-row', 'msa-rawrow', 'msa-x-more', 'msa-x-tasks']) {
        home.querySelectorAll(`.${className}`).forEach(node => node.classList.remove(className));
      }
      home.querySelectorAll('[data-msa-section]').forEach(node => node.removeAttribute('data-msa-section'));
      homeNote?.remove();
      home = shell = article = articleKey = searchScope = savedScroll = homeNote = undefined;
      noticeIndex = boardNotices = [];
      accountActions = new Map();
    }

    /* ---------- 工作台 ---------- */
    // 从原站工作台读出全部模块、快速入口和收藏。原站节点留在页面里但不显示，点击时转交给它们。
    function readWorkbench(root) {
      const shortcuts = selector => [...root.querySelectorAll(`${selector} .quick-grid > *`)]
        .map(node => ({ name: cleanTitle(node.querySelector('.quick-label')?.textContent || node.textContent), node }))
        .filter(item => item.name);
      const platforms = [...root.querySelectorAll('.category-card')].map(card => ({
        name: cleanTitle(card.querySelector('h1, h2, h3, h4')?.textContent),
        modules: [...card.querySelectorAll('.module-link')].map(node => ({ name: cleanTitle(node.textContent), node }))
          .filter(module => module.name),
      })).filter(platform => platform.name && platform.modules.length);
      return { platforms, quick: shortcuts('.quick-part'), saved: shortcuts('.favorites-part') };
    }

    function openWorkbenchModule({ name, platform, shortcut }) {
      const model = readWorkbench(nativePage.root);
      const shortcutNode = [...model.saved, ...model.quick].find(item => item.name === name)?.node;
      const moduleNode = model.platforms.filter(item => !platform || item.name === platform)
        .flatMap(item => item.modules).find(module => module.name === name)?.node;
      ((shortcut && shortcutNode) || moduleNode || shortcutNode)?.click();
    }

    // 各应用的图标：原站只在平台页上给每个应用配了图标（Element Plus 的图标，1024 画布），工作台上读不到，所以抄在这里。
    // 认不出的应用用一个四格的通用图标。
    const moduleIcons = {
      "全院通讯录": ["m174.72 855.68 135.296-45.12 23.68 11.84C388.096 849.536 448.576 864 512 864c211.84 0 384-166.784 384-352S723.84 160 512 160 128 326.784 128 512c0 69.12 24.96 139.264 70.848 199.232l22.08 28.8-46.272 115.584zm-45.248 82.56A32 32 0 0 1 89.6 896l58.368-145.92C94.72 680.32 64 596.864 64 512 64 299.904 256 96 512 96s448 203.904 448 416-192 416-448 416a461.06 461.06 0 0 1-206.912-48.384l-175.616 58.56z", "M352 576h320q32 0 32 32t-32 32H352q-32 0-32-32t32-32m32-192h256q32 0 32 32t-32 32H384q-32 0-32-32t32-32"],
      "师生访谈": ["M600.704 64a32 32 0 0 1 30.464 22.208l35.2 109.376c14.784 7.232 28.928 15.36 42.432 24.512l112.384-24.192a32 32 0 0 1 34.432 15.36L944.32 364.8a32 32 0 0 1-4.032 37.504l-77.12 85.12a357 357 0 0 1 0 49.024l77.12 85.248a32 32 0 0 1 4.032 37.504l-88.704 153.6a32 32 0 0 1-34.432 15.296L708.8 803.904c-13.44 9.088-27.648 17.28-42.368 24.512l-35.264 109.376A32 32 0 0 1 600.704 960H423.296a32 32 0 0 1-30.464-22.208L357.696 828.48a352 352 0 0 1-42.56-24.64l-112.32 24.256a32 32 0 0 1-34.432-15.36L79.68 659.2a32 32 0 0 1 4.032-37.504l77.12-85.248a357 357 0 0 1 0-48.896l-77.12-85.248A32 32 0 0 1 79.68 364.8l88.704-153.6a32 32 0 0 1 34.432-15.296l112.32 24.256c13.568-9.152 27.776-17.408 42.56-24.64l35.2-109.312A32 32 0 0 1 423.232 64H600.64zm-23.424 64H446.72l-36.352 113.088-24.512 11.968a294 294 0 0 0-34.816 20.096l-22.656 15.36-116.224-25.088-65.28 113.152 79.68 88.192-1.92 27.136a293 293 0 0 0 0 40.192l1.92 27.136-79.808 88.192 65.344 113.152 116.224-25.024 22.656 15.296a294 294 0 0 0 34.816 20.096l24.512 11.968L446.72 896h130.688l36.48-113.152 24.448-11.904a288 288 0 0 0 34.752-20.096l22.592-15.296 116.288 25.024 65.28-113.152-79.744-88.192 1.92-27.136a293 293 0 0 0 0-40.256l-1.92-27.136 79.808-88.128-65.344-113.152-116.288 24.96-22.592-15.232a288 288 0 0 0-34.752-20.096l-24.448-11.904L577.344 128zM512 320a192 192 0 1 1 0 384 192 192 0 0 1 0-384m0 64a128 128 0 1 0 0 256 128 128 0 0 0 0-256"],
      "学生活动室预约": ["M128 384v512h768V192H768v32a32 32 0 1 1-64 0v-32H320v32a32 32 0 0 1-64 0v-32H128v128h768v64zm192-256h384V96a32 32 0 1 1 64 0v32h160a32 32 0 0 1 32 32v768a32 32 0 0 1-32 32H96a32 32 0 0 1-32-32V160a32 32 0 0 1 32-32h160V96a32 32 0 0 1 64 0zm-32 384h64a32 32 0 0 1 0 64h-64a32 32 0 0 1 0-64m0 192h64a32 32 0 1 1 0 64h-64a32 32 0 1 1 0-64m192-192h64a32 32 0 0 1 0 64h-64a32 32 0 0 1 0-64m0 192h64a32 32 0 1 1 0 64h-64a32 32 0 1 1 0-64m192-192h64a32 32 0 1 1 0 64h-64a32 32 0 1 1 0-64m0 192h64a32 32 0 1 1 0 64h-64a32 32 0 1 1 0-64"],
      "奖励奖学金": ["M480 896V702.08A256.26 256.26 0 0 1 264.064 512h-32.64a96 96 0 0 1-91.968-68.416L93.632 290.88a76.8 76.8 0 0 1 73.6-98.88H256V96a32 32 0 0 1 32-32h448a32 32 0 0 1 32 32v96h88.768a76.8 76.8 0 0 1 73.6 98.88L884.48 443.52A96 96 0 0 1 792.576 512h-32.64A256.26 256.26 0 0 1 544 702.08V896h128a32 32 0 1 1 0 64H352a32 32 0 1 1 0-64zm224-448V128H320v320a192 192 0 1 0 384 0m64 0h24.576a32 32 0 0 0 30.656-22.784l45.824-152.768A12.8 12.8 0 0 0 856.768 256H768zm-512 0V256h-88.768a12.8 12.8 0 0 0-12.288 16.448l45.824 152.768A32 32 0 0 0 231.424 448z"],
      "综合测评": ["m665.216 768 110.848 192h-73.856L591.36 768H433.024L322.176 960H248.32l110.848-192H160a32 32 0 0 1-32-32V192H64a32 32 0 0 1 0-64h896a32 32 0 1 1 0 64h-64v544a32 32 0 0 1-32 32zM832 192H192v512h640zM352 448a32 32 0 0 1 32 32v64a32 32 0 0 1-64 0v-64a32 32 0 0 1 32-32m160-64a32 32 0 0 1 32 32v128a32 32 0 0 1-64 0V416a32 32 0 0 1 32-32m160-64a32 32 0 0 1 32 32v192a32 32 0 1 1-64 0V352a32 32 0 0 1 32-32"],
      "优秀毕业生": ["M480 896V702.08A256.26 256.26 0 0 1 264.064 512h-32.64a96 96 0 0 1-91.968-68.416L93.632 290.88a76.8 76.8 0 0 1 73.6-98.88H256V96a32 32 0 0 1 32-32h448a32 32 0 0 1 32 32v96h88.768a76.8 76.8 0 0 1 73.6 98.88L884.48 443.52A96 96 0 0 1 792.576 512h-32.64A256.26 256.26 0 0 1 544 702.08V896h128a32 32 0 1 1 0 64H352a32 32 0 1 1 0-64zm224-448V128H320v320a192 192 0 1 0 384 0m64 0h24.576a32 32 0 0 0 30.656-22.784l45.824-152.768A12.8 12.8 0 0 0 856.768 256H768zm-512 0V256h-88.768a12.8 12.8 0 0 0-12.288 16.448l45.824 152.768A32 32 0 0 0 231.424 448z"],
      "毕业生管理": ["M832 384H576V128H192v768h640zm-26.496-64L640 154.496V320zM160 64h480l256 256v608a32 32 0 0 1-32 32H160a32 32 0 0 1-32-32V96a32 32 0 0 1 32-32m160 448h384v64H320zm0-192h160v64H320zm0 384h384v64H320z"],
      "离校管理": ["M256 640v192h640V384H768v-64h150.976c14.272 0 19.456 1.472 24.64 4.288a29.06 29.06 0 0 1 12.16 12.096c2.752 5.184 4.224 10.368 4.224 24.64v493.952c0 14.272-1.472 19.456-4.288 24.64a29.06 29.06 0 0 1-12.096 12.16c-5.184 2.752-10.368 4.224-24.64 4.224H233.024c-14.272 0-19.456-1.472-24.64-4.288a29.06 29.06 0 0 1-12.16-12.096c-2.688-5.184-4.224-10.368-4.224-24.576V640z", "M768 192H128v448h640zm64-22.976v493.952c0 14.272-1.472 19.456-4.288 24.64a29.06 29.06 0 0 1-12.096 12.16c-5.184 2.752-10.368 4.224-24.64 4.224H105.024c-14.272 0-19.456-1.472-24.64-4.288a29.06 29.06 0 0 1-12.16-12.096C65.536 682.432 64 677.248 64 663.04V169.024c0-14.272 1.472-19.456 4.288-24.64a29.06 29.06 0 0 1 12.096-12.16C85.568 129.536 90.752 128 104.96 128h685.952c14.272 0 19.456 1.472 24.64 4.288a29.06 29.06 0 0 1 12.16 12.096c2.752 5.184 4.224 10.368 4.224 24.64z", "M448 576a160 160 0 1 1 0-320 160 160 0 0 1 0 320m0-64a96 96 0 1 0 0-192 96 96 0 0 0 0 192"],
      "出国交流资助/出访审批": ["M288 128h608L736 384l160 256H288v320h-96V64h96z"],
      "博士生工位管理": ["M192 128v704h384V128zm-32-64h448a32 32 0 0 1 32 32v768a32 32 0 0 1-32 32H160a32 32 0 0 1-32-32V96a32 32 0 0 1 32-32", "M256 256h256v64H256zm0 192h256v64H256zm0 192h256v64H256zm384-128h128v64H640zm0 128h128v64H640zM64 832h896v64H64z", "M640 384v448h192V384zm-32-64h256a32 32 0 0 1 32 32v512a32 32 0 0 1-32 32H608a32 32 0 0 1-32-32V352a32 32 0 0 1 32-32"],
      "博士生资格考试": ["M704 192h160v736H160V192h160.064v64H704zM311.616 537.28l-45.312 45.248L447.36 763.52l316.8-316.8-45.312-45.184L447.36 673.024zM384 192V96h256v96z"],
      "助教系统": ["M576 128v288l96-96 96 96V128h128v768H320V128zm-448 0h128v768H128z"],
    };
    const fallbackIcon = ['M160 160h288v288H160zm64 64v160h160V224zm352-64h288v288H576zm64 64v160h160V224zM160 576h288v288H160zm64 64v160h160V640zm352-64h288v288H576zm64 64v160h160V640z'];
    function moduleIcon(name) {
      const space = 'http://www.w3.org/2000/svg';
      const drawing = document.createElementNS(space, 'svg');
      drawing.setAttribute('viewBox', '0 0 1024 1024');
      drawing.setAttribute('aria-hidden', 'true');
      for (const shape of moduleIcons[name] ?? fallbackIcon) {
        const path = document.createElementNS(space, 'path');
        path.setAttribute('fill', 'currentColor');
        path.setAttribute('d', shape);
        drawing.append(path);
      }
      const holder = element('span', 'msa-tile__icon');
      holder.append(drawing);
      return holder;
    }

    function workbenchTile(item) {
      const tile = element('div', 'msa-tile');
      tile.dataset.name = item.name;
      tile.dataset.platform = item.platform;
      const open = button('msa-tile__main');
      open.append(moduleIcon(item.name), element('span', 'msa-tile__name', item.name));
      open.addEventListener('click', () => openWorkbenchModule(item));
      const starred = favorites.has(item.name);
      const star = button('msa-tile__star');
      star.setAttribute('aria-pressed', String(starred));
      star.setAttribute('aria-label', `${starred ? '取消收藏' : '收藏'}${item.name}`);
      star.title = starred ? '取消收藏' : '收藏到常用';
      star.addEventListener('click', () => {
        if (starred) favorites.delete(item.name);
        else favorites.add(item.name);
        store?.set('favorites', [...favorites]);
        nativePage.wb.focus = item.name;
        sync();
      });
      tile.append(open, star);
      return tile;
    }

    // 「我的待办」卡片：首页和工作台共用，内容和待办管理页相同。这里只读；新增和勾选在待办管理页里做。
    // alive 返回 false 时（页面已经换了）不再往卡片里写。
    function createTodoCard(alive) {
      const node = element('section', 'msa-card msa-todos');
      node.setAttribute('aria-label', '我的待办');
      const head = createPageHead();
      head.set({ title: '我的待办' });
      if (siteRouter()?.getRoutes?.().some(record => record.path === '/schedule/todo-list')) {
        const manage = button('msa-link', '管理');
        manage.addEventListener('click', () => openNativePath('/schedule/todo-list'));
        head.action(manage);
      }
      const status = element('p', 'msa-status');
      status.setAttribute('role', 'status');
      const list = element('ul', 'msa-list');
      node.append(head.node, status, list);
      const load = async () => {
        status.hidden = false;
        status.textContent = '正在读取待办…';
        const { items, failed } = await noticeApi.listTodos();
        if (!alive()) return;
        list.replaceChildren(...items.map(todo => {
          const row = element('li', 'msa-todo');
          const main = element('div', 'msa-todo__main');
          main.append(element('span', 'msa-todo__title', todo.title));
          if (todo.description) main.append(element('span', 'msa-todo__desc', todo.description));
          row.append(main);
          if (todo.time) row.append(element('time', 'msa-row__date', cleanTime(todo.time) || todo.time));
          if (todo.path) {
            const open = button('msa-link', todo.action);
            open.addEventListener('click', () => openNativePath(todo.path));
            row.append(open);
          }
          return row;
        }));
        head.meta(items.length ? `共 ${items.length} 项` : '');
        status.hidden = items.length > 0 && !failed;
        status.textContent = failed ? '暂时无法读取待办。' : '暂无待办';
        if (failed) {
          const retry = button('msa-link', '重试');
          retry.addEventListener('click', load);
          status.append(retry);
        }
        schedule();
      };
      load();
      return { node };
    }

    function syncTodoCard() {
      if (!noticeApi.listTodos) return;
      if (!nativePage.todo) {
        const page = nativePage;
        nativePage.todo = createTodoCard(() => nativePage === page);
      }
      if (!nativePage.todo.node.isConnected) nativePage.wb.node.before(nativePage.todo.node);
    }

    // 首页左列的待办：和工作台是同一张卡片，原站首页自己的待办卡片藏起来。
    function syncHomeTodos() {
      if (!noticeApi.listTodos) return;
      home.querySelector('.todo-section')?.classList.add('msa-x-tasks');
      if (home.querySelector(':scope > .msa-todos')) return;
      const page = home;
      const { node } = createTodoCard(() => home === page);
      node.dataset.msaSection = 'tasks';
      home.querySelector(':scope > .msa-today')?.after(node) ?? home.prepend(node);
    }

    // 应用导航：标题行右侧的筛选（全部、收藏、各平台）和一组模块方块，选哪个就显示哪些。
    function syncWorkbench(root) {
      const model = readWorkbench(root);
      const modules = model.platforms.flatMap(platform => platform.modules.map(module => ({ name: module.name, platform: platform.name })));
      if (!modules.length) {
        nativePage.wb?.node.remove();
        nativePage.wb = undefined;
        return false;
      }
      const names = model.platforms.map(platform => platform.name);
      if (workbenchFilter && workbenchFilter !== favoritesTab && !names.includes(workbenchFilter)) workbenchFilter = '';
      // 原站「我的收藏」里的入口也算收藏；不属于任何平台的只在「收藏」标签下出现。
      const savedNames = [...new Set(model.saved.map(item => item.name))];
      const extras = savedNames.filter(name => !modules.some(module => module.name === name))
        .map(name => ({ name, platform: '', shortcut: true }));
      let view = nativePage.wb;
      if (!view) {
        const node = element('section', 'msa-card msa-wb');
        node.setAttribute('aria-label', '应用导航');
        const head = createPageHead();
        head.set({ title: '应用导航' });
        const grid = element('div', 'msa-tiles');
        const empty = element('p', 'msa-status');
        empty.hidden = true;
        node.append(head.node, grid, empty);
        view = nativePage.wb = { node, head, grid, empty, tabs: [], key: '' };
      }
      if (!view.node.isConnected) shell.after(view.node);
      const key = JSON.stringify([names, modules, savedNames, [...favorites]]);
      if (view.key === key) return true;
      view.key = key;
      view.tabs = ['', favoritesTab, ...names];
      view.grid.replaceChildren(...[...modules, ...extras].map(item => {
        const tile = workbenchTile(item);
        if (savedNames.includes(item.name)) tile.dataset.saved = 'true';
        return tile;
      }));
      if (view.focus) {
        [...view.grid.children].find(tile => tile.dataset.name === view.focus)?.querySelector('.msa-tile__star').focus({ preventScroll: true });
        view.focus = undefined;
      }
      return true;
    }

    function filterWorkbench(query) {
      const view = nativePage.wb;
      // 筛选（全部、收藏、各平台）在标题行右侧的切换里。
      view.head.switcher(view.tabs.map(name => ({
        label: name || '全部',
        current: name === workbenchFilter,
        action: () => {
          workbenchFilter = name;
          updateSearch();
        },
      })));
      let count = 0;
      for (const tile of view.grid.children) {
        const inTab = workbenchFilter === favoritesTab ? favorites.has(tile.dataset.name) || Boolean(tile.dataset.saved)
          : workbenchFilter ? tile.dataset.platform === workbenchFilter : Boolean(tile.dataset.platform);
        const matches = inTab && tile.dataset.name.toLowerCase().includes(query);
        tile.classList.toggle('msa-hidden', !matches);
        if (matches) count++;
      }
      setText(view.empty, workbenchFilter === favoritesTab && !query ? '还没有收藏。点应用右侧的星标，它就会出现在这里。' : '没有匹配的应用。');
      view.empty.hidden = count > 0;
      view.head.meta(query ? `找到 ${count} 个应用` : '');
    }

    /* ---------- 业务页 ---------- */
    /* ---------- 活动室预约列表 ---------- */
    // 原站的「列表」视图是一张「活动室 × 一周七天」的表。这里把表里的数据读出来重新排版，提供两种看法：
    // 按教室（选一间活动室，看它一周七天的占用）和按时间（选一天，看各活动室全天的占用）。
    // 换周和预约都转交给原站的按钮；智能预约和卡片视图不显示。
    const clock = value => { const [hour, minute] = value.split(':').map(Number); return hour * 60 + minute; };

    function calendarDate(date) {
      return [date.getFullYear(), date.getMonth() + 1, date.getDate()].map(part => String(part).padStart(2, '0')).join('-');
    }

    function roomDates(label) {
      const now = new Date();
      return [...label.matchAll(/(?:(\d{4})年)?(\d{1,2})[月\-/](\d{1,2})/g)].map(([, year, month, day]) => {
        const date = new Date(Number(year) || now.getFullYear(), Number(month) - 1, Number(day));
        if (!year && now - date > 180 * 864e5) date.setFullYear(date.getFullYear() + 1);
        if (!year && date - now > 180 * 864e5) date.setFullYear(date.getFullYear() - 1);
        return calendarDate(date);
      });
    }

    function roomDateLabel(date, today) {
      const [year, month, day] = date.split('-').map(Number);
      return [`${month}/${day}`, date === today ? '今天' : `周${'日一二三四五六'[new Date(year, month - 1, day).getDay()]}`];
    }

    function roomPeriods(buttons) {
      return [...buttons].map(node => {
        const label = cleanTitle(node.textContent);
        const [start, end] = roomDates(label);
        return { node, label, start, end, current: node.classList.contains('el-button--primary') };
      });
    }

    function rememberRoomDate(date) {
      if (date && history.state?.msaRoomDate !== date) {
        history.replaceState({ ...history.state, msaRoomDate: date }, '');
      }
      schedule();
    }

    function activeRoomDate(dates, periods, today) {
      const query = new URLSearchParams(location.search);
      const wanted = history.state?.msaRoomDate || query.get('msa-date') || query.get('clickedDate');
      if (dates.includes(wanted)) return { date: wanted };
      if (wanted) {
        const target = periods.find(period => period.start <= wanted && wanted <= period.end);
        if (target) {
          if (!target.current && nativePage.roomsPeriod !== target.node) {
            nativePage.roomsPeriod = target.node;
            target.node.click();
          }
          return {};
        }
      }
      return { date: dates.includes(today) ? today : dates[0], unavailable: wanted };
    }

    function listRoom(first) {
      const code = cleanTitle(first?.querySelector('button')?.textContent);
      const label = cleanTitle(first?.textContent);
      const name = code && label.startsWith(code) ? label.slice(code.length).trim() : label;
      return { code: code || name, name: !code || name === code ? '' : name };
    }

    function readRooms(list) {
      const table = list.querySelector('.list-view-table');
      if (!table) return;
      const days = [...table.querySelectorAll('.el-table__header-wrapper th')].slice(1)
        .map(cell => roomDates(cleanTitle(cell.textContent))[0]);
      const rooms = [...table.querySelectorAll('.el-table__body-wrapper tbody tr')].map(row => {
        const [first, ...cells] = row.children;
        return {
          ...listRoom(first),
          days: cells.map(cell => ({
            open: Boolean(cell.querySelector('.list-cell-btn:not(:disabled)')),
            slots: [...cell.querySelectorAll('.list-reservation-item')].flatMap(item => {
              const match = cleanTitle(item.textContent).match(/^(\d{1,2}:\d{2})\s*[-–~至]\s*(\d{1,2}:\d{2})\s*(.*?)\s*(?:[（(]([^（）()]*)[）)])?$/);
              return match ? [{ start: match[1], end: match[2], title: match[3], status: match[4] || '' }] : [];
            }),
          })),
        };
      }).filter(room => room.code);
      return { days, rooms };
    }

    const roomName = item => `${item.code}${item.name && item.name !== item.code ? ` ${item.name}` : ''}`;

    // 两页共用一行工具：左边两个下拉，「按教室查看」选一间活动室，「按时间查看」选这一周的某一天；右边换周。
    // 下拉就是目录行右侧的那种切换（带下箭头、移入展开），当前用的那个带底色并写出选的是哪一项。
    // 工具行只建一次，重画表格时不动它，下拉和焦点不会被打断。
    function roomsToolbar(host) {
      let view = nativePage.rooms;
      if (!view) {
        view = nativePage.rooms = { node: element('section', 'msa-rooms'), key: '' };
        view.bar = element('div', 'msa-rooms__bar');
        const modes = element('div', 'msa-rooms__modes');
        view.choices = Object.fromEntries(['room', 'time'].map(mode => {
          const head = createPageHead();
          const node = head.node.querySelector('.msa-switch');
          modes.append(node);
          return [mode, { head, node }];
        }));
        view.weeks = element('div', 'msa-rooms__weeks');
        const step = (text, name, offset) => {
          const control = button('msa-rooms__step', text);
          control.setAttribute('aria-label', name);
          control.addEventListener('click', () => rememberRoomDate(view.periods[view.week + offset]?.start));
          return control;
        };
        view.previousWeek = step('‹', '上一周', -1);
        view.nextWeek = step('›', '下一周', 1);
        view.weekLabel = element('span', 'msa-rooms__week');
        view.weeks.append(view.previousWeek, view.weekLabel, view.nextWeek);
        view.status = element('p', 'msa-status');
        view.status.setAttribute('role', 'status');
        view.status.hidden = true;
        view.body = element('div', 'msa-rooms__body');
        view.scroll = element('div', 'msa-rooms__scroll');
        view.legend = element('div', 'msa-rooms__legend');
        view.body.append(view.scroll, view.legend);
        view.bar.append(modes, view.weeks);
        view.node.append(view.bar, view.status, view.body);
      }
      if (view.node.parentElement !== host) host.prepend(view.node);
      return view;
    }

    // mode 是当前这一页的看法：'room'（快速预约页）或 'time'（列表页）。
    function fillRoomsToolbar(view, { mode, date, today, roomCode = '', rooms, dates, periods, openRoom, openDate }) {
      Object.assign(view, { date, periods });
      const choose = (name, title, options) => {
        const { head, node } = view.choices[name];
        const active = mode === name;
        const current = options.find(option => option.current)?.label;
        // 活动室清单还没读到时只有当前这一间，也照常显示。
        head.switcher(options, active && current ? `${title}：${current}` : title, 1);
        node.classList.toggle('is-active', active);
      };
      choose('room', '按教室查看', rooms.map(room => ({
        label: roomName(room),
        current: mode === 'room' && room.code === roomCode,
        action: () => openRoom(room),
      })));
      // 日期从今天开始列，过去的几天不列；这一周已经整个过去时照常全列。
      const days = dates.filter(Boolean);
      const upcoming = days.filter(value => value >= today || (mode === 'time' && value === date));
      choose('time', '按时间查看', (upcoming.length ? upcoming : days).map(value => ({
        label: roomDateLabel(value, today).join(' '),
        current: mode === 'time' && value === date,
        action: () => openDate(value),
      })));
      view.week = periods.findIndex(period => period.current);
      view.weeks.hidden = view.week < 0;
      setText(view.weekLabel, periods[view.week]?.label ?? '');
      view.previousWeek.disabled = !periods[view.week - 1];
      view.nextWeek.disabled = !periods[view.week + 1];
    }

    function roomStatus(view, message) {
      setText(view.status, message);
      view.status.hidden = !message;
    }

    function createRoomGrid(columns, rows) {
      const grid = element('div', 'msa-daygrid');
      grid.style.setProperty('--msa-cols', String(columns));
      grid.style.setProperty('--msa-rows', String(rows));
      grid.classList.toggle('msa-daygrid--wide', columns > 7);
      return grid;
    }

    function placeRoomCell(node, row, span, column) {
      node.style.gridRow = `${row} / span ${span}`;
      node.style.gridColumn = String(column);
      return node;
    }

    function showRoomGrid(view, grid, statuses, hint) {
      view.body.hidden = !grid;
      if (!grid) return;
      const { scroll, legend } = view;
      const left = scroll.scrollLeft, top = scroll.scrollTop;
      const focus = scroll.contains(document.activeElement) ? document.activeElement.dataset.slot : undefined;
      scroll.replaceChildren(grid);
      scroll.scrollTo(left, top);
      if (focus) [...grid.querySelectorAll('[data-slot]')].find(node => node.dataset.slot === focus)?.focus({ preventScroll: true });
      legend.replaceChildren(...statuses.map(([style, label]) => element('span', `msa-rooms__legend-${style}`, label)),
        ...(hint ? [element('p', 'msa-rooms__hint', hint)] : []));
    }

    function roomsListAddress(date) {
      const url = new URL(roomsListUrl, location.href);
      if (date) url.searchParams.set('msa-date', date);
      return url;
    }

    function openRoom(item, date) {
      const id = roomIds[item.code];
      if (id) {
        const query = new URLSearchParams({ roomId: id, clickedDate: date });
        openNativePath(`/activity-room/quick-book?${query}`);
        return;
      }
      const url = roomsListAddress(date);
      const request = { code: item.code, date, href: url.href };
      keepRoomHandoff(request);
      navigate(url).then(opened => {
        if (!opened && roomHandoff === request) keepRoomHandoff();
      });
    }

    function bookRoom(list, room, date, replaceOverview = false) {
      const table = list.querySelector('.list-view-table');
      if (!table) return false;
      const headers = [...table.querySelectorAll('.el-table__header-wrapper th')];
      const day = headers.findIndex(cell => roomDates(cleanTitle(cell.textContent))[0] === date);
      if (day < 1) return false;
      const row = [...table.querySelectorAll('.el-table__body-wrapper tbody tr')]
        .find(node => listRoom(node.firstElementChild).code === room.code);
      const action = row?.children[day]?.querySelector('.list-cell-btn:not(:disabled)');
      if (!action) return false;
      const router = siteRouter();
      const from = router?.currentRoute?.value?.fullPath;
      openingRoom = { code: room.code, date, from };
      if (replaceOverview && router?.beforeEach) {
        // 原站的按钮会 push。换教室时用这次跳转替换临时打开的概览。
        const stop = router.beforeEach((to, previous) => {
          stop();
          if (previous.fullPath === from && to.path === '/activity-room/quick-book' && to.query.clickedDate === date) {
            return { path: to.path, query: to.query, hash: to.hash, replace: true };
          }
        });
      }
      rememberRoomDate(date);
      action.click();
      return true;
    }

    // 按时间查看（列表页）：从原站列表读取房间和已有预约，选一天，行是时段、列是活动室。
    function syncRooms(app) {
      const quick = app.querySelector('.quick-book-page');
      if (quick) { syncRoomBooking(app, quick); return; }
      const list = app.querySelector('.activity-room-list.booking-room-list');
      const model = list && readRooms(list);
      if (list && !model) {
        // 原站默认是卡片视图：替用户切到列表视图，同一个按钮只点一次。
        const toggle = [...list.querySelectorAll('.filter-card .el-button-group button')].find(node => actionLabel(node) === '列表');
        if (toggle && nativePage.roomsToggle !== toggle) {
          nativePage.roomsToggle = toggle;
          toggle.click();
        }
      }
      setNativeClasses(app, 'msa-x-rooms', !list ? [] : [...list.querySelectorAll(model
        ? ':scope > .smart-booking-card, :scope > .filter-card, :scope > .view-switch, :scope > .list-view-container, :scope > .card-view-layout'
        : ':scope > .smart-booking-card')]);
      if (!model) {
        nativePage.rooms?.node.remove();
        nativePage.rooms = undefined;
        return;
      }
      const currentUrl = new URL(location.href);
      currentUrl.searchParams.delete('msa-date');
      roomsListUrl = currentUrl.pathname + currentUrl.search;
      const names = model.rooms.map(({ code, name }) => ({ code, name }));
      if (names.length && !nativeSearchInput(list)?.value && JSON.stringify(names) !== JSON.stringify(roomList)) {
        roomList = names;
        store?.set('roomList', names);
      }
      const view = roomsToolbar(list);
      const periods = roomPeriods(list.querySelectorAll('.date-buttons-scroll button'));
      const now = new Date();
      const today = calendarDate(now);
      const { date, unavailable } = activeRoomDate(model.days, periods, today);
      if (!date) {
        view.key = '';
        roomStatus(view, '正在加载所选日期…');
        showRoomGrid(view);
        return;
      }
      const day = model.days.indexOf(date);
      const roomUnavailable = room => !room.days[day]?.open;
      const open = item => {
        if (!bookRoom(list, item, date)) {
          view.roomMessage = `${roomName(item)} 在这一天不可预约。`;
          roomStatus(view, view.roomMessage);
        }
      };
      if (roomHandoff?.href === location.href) {
        const { code, date: requested } = roomHandoff;
        keepRoomHandoff();
        if (date === requested && bookRoom(list, { code }, date, true)) return;
        view.roomMessage = `${code} 在所选日期不可预约。`;
      }
      const elapsed = date === today ? now.getHours() * 60 + now.getMinutes() : date < today ? 24 * 60 : -1;
      const key = JSON.stringify([date, today, Math.floor(elapsed / 30), periods.find(item => item.current)?.label, model]);
      if (view.key === key) return;
      if (view.date && view.date !== date) view.roomMessage = '';
      view.key = key;
      fillRoomsToolbar(view, { mode: 'time', date, today, rooms: names, dates: model.days, periods, openRoom: open, openDate: rememberRoomDate });
      const message = view.roomMessage || (unavailable ? '所选日期不在原站开放范围内，现显示最早可查看的一天。' : '');
      roomStatus(view, message);
      if (!model.rooms.length) {
        roomStatus(view, message || '没有匹配的活动室。');
        showRoomGrid(view);
        return;
      }
      const slotText = slot => `${slot.start ? `${slot.start}–${slot.end} ` : ''}${slot.title}${slot.status && slot.status !== '已批准' ? `（${slot.status}）` : ''}`;
      const taken = room => room.days[day]?.slots ?? [];
      const slots = model.rooms.flatMap(taken);
      const from = Math.min(8, ...slots.map(slot => Math.floor(clock(slot.start) / 60)));
      const to = Math.max(22, ...slots.map(slot => Math.ceil(clock(slot.end) / 60)));
      const grid = createRoomGrid(model.rooms.length, (to - from) * 2);
      const time = minutes => `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
      const line = minutes => 2 + (minutes - from * 60) / 30;
      const dateLabel = roomDateLabel(date, today).join(' ');
      grid.append(placeRoomCell(element('span', 'msa-daygrid__corner', '时段'), 1, 1, 1));
      model.rooms.forEach((room, index) => {
        const column = index + 2;
        const head = placeRoomCell(element('span', 'msa-daygrid__head'), 1, 1, column);
        head.append(element('span', 'msa-rooms__code', room.code));
        if (room.name) head.append(element('span', 'msa-daygrid__heading-note', room.name));
        head.title = roomName(room);
        grid.append(head);
        const reserved = taken(room);
        const free = start => start > elapsed && !roomUnavailable(room)
          && !reserved.some(slot => start < clock(slot.end) && start + 30 > clock(slot.start));
        for (let start = from * 60; start < to * 60; start += 60) {
          const first = free(start), second = free(start + 30);
          const add = (minutes, span, available) => {
            const label = `${time(minutes)}–${time(minutes + span * 30)}`;
            const cell = available ? button('msa-daygrid__free') : element('span', 'msa-daygrid__off');
            if (available) {
              cell.title = `查看 ${roomName(room)} · ${dateLabel} ${label}`;
              cell.setAttribute('aria-label', cell.title);
              cell.addEventListener('click', () => open(room));
            }
            grid.append(placeRoomCell(cell, line(minutes), span, column));
          };
          if (first === second) add(start, 2, first);
          else { add(start, 1, first); add(start + 30, 1, second); }
        }
        for (const slot of reserved) {
          const start = Math.floor(line(clock(slot.start))), end = Math.ceil(line(clock(slot.end)));
          const block = placeRoomCell(element('span', 'msa-daygrid__busy', '已占用'), start, Math.max(1, end - start), column);
          block.title = slotText(slot);
          block.setAttribute('aria-label', `${roomName(room)} ${block.title}`);
          grid.append(block);
        }
      });
      for (let hour = from; hour < to; hour++) {
        grid.append(placeRoomCell(element('span', 'msa-daygrid__hour', `${time(hour * 60)}–${time((hour + 1) * 60)}`), line(hour * 60), 2, 1));
      }
      showRoomGrid(view, grid, [['free', '可预约'], ['busy', '已占用'], ['off', '不可选']], '');
    }

    // 选人弹窗里脚本要做的两件事：标题去掉表情符号、候选一栏的翻页换成统一的样子。
    // 单独成一个函数：只有弹窗里面在变时（勾选人、翻页、搜索）只跑这一段，不必把整页重新对一遍。
    function syncPickers(scope) {
      // 选人弹窗的标题去掉开头的表情符号。
      for (const heading of scope.querySelectorAll('.el-dialog__title')) {
        const plain = heading.textContent.replace(/^[^\p{L}\p{N}]+/u, '');
        if (plain && plain !== heading.textContent) heading.textContent = plain;
      }
      // 选人弹窗候选一栏的翻页换成和其他页面一样的「上一页 第 x / y 页 下一页」，点击转给原来的翻页。
      for (const native of scope.querySelectorAll('.el-overlay-dialog .el-pagination')) {
        const host = native.parentElement;
        let pager = host.querySelector(':scope > .msa-pager');
        if (!pager) {
          pager = element('nav', 'msa-pager msa-pager--plain');
          const turn = (label, selector) => {
            const control = button('msa-pager__button', label);
            control.addEventListener('click', () => host.querySelector(`.el-pagination ${selector}`)?.click());
            return control;
          };
          pager.append(turn('上一页', '.btn-prev'), element('span', 'msa-pager__label'), turn('下一页', '.btn-next'));
          host.append(pager);
        }
        const numbers = [...native.querySelectorAll('.el-pager li.number')].map(item => Number(item.textContent));
        const page = Number(native.querySelector('.el-pager li.is-active')?.textContent) || 1;
        const last = Math.max(page, ...numbers, 1);
        const [prev, label, next] = pager.children;
        const text = `第 ${page} / ${last} 页`;
        if (label.textContent !== text) label.textContent = text;
        prev.disabled = !!native.querySelector('.btn-prev')?.disabled;
        next.disabled = !!native.querySelector('.btn-next')?.disabled;
      }
    }

    // 按教室查看（快速预约页）：一间活动室一周的时段，行是时段、列是日期；点格子转去勾原站的时段控件，预约表单仍由原站处理。
    function syncRoomBooking(app, quick) {
      const current = {
        code: cleanTitle(quick.querySelector('.room-no-tag')?.textContent),
        name: cleanTitle(quick.querySelector('.room-name-text')?.textContent),
      };
      if (!current.code) current.code = current.name;
      if (current.name === current.code) current.name = '';
      const weekRow = [...quick.querySelectorAll('p')].find(node => /^选择周期/.test(cleanTitle(node.textContent)))?.parentElement;
      const periods = roomPeriods(weekRow?.querySelectorAll('button') ?? []);
      const headers = () => [...quick.querySelectorAll('.el-table__header-wrapper .date-header-title')]
        .map(node => roomDates(cleanTitle(node.textContent))[0]);
      const dates = headers();
      // 原站表里带时段的行；每行最后几格对应各天。
      const slotRows = () => [...quick.querySelectorAll('.quick-book-left-panel .el-table__body-wrapper tbody tr')]
        .filter(row => row.querySelector('.time-slot-cell'));
      const dayCells = (row, count) => [...(row?.children ?? [])].slice(-count);
      const slots = dates.length && dates.every(Boolean) ? slotRows().map(row => ({
        label: cleanTitle(row.querySelector('.time-slot-cell').textContent),
        cells: dayCells(row, dates.length).map(cell => {
          const input = cell.querySelector('input[type="checkbox"]');
          return {
            text: cleanTitle(cell.textContent),
            // 已被占用的格子里原站分行写了预约人和事由。
            lines: input ? [] : [...new Set([...cell.querySelectorAll('.cell *')].filter(node => !node.children.length)
              .map(node => cleanTitle(node.textContent)).filter(Boolean))],
            open: Boolean(input && !input.disabled),
            picked: Boolean(input?.checked || cell.querySelector('.el-checkbox.is-checked')),
          };
        }),
      })) : [];
      // 表单里不显示活动时间和预定人：时段在表里看得到，预定人就是自己。
      const formItems = [...quick.querySelectorAll('.quick-book-form .el-form-item')];
      const labelled = pattern => formItems.filter(item => pattern.test(cleanTitle(item.querySelector('.el-form-item__label')?.textContent)));
      setNativeClasses(app, 'msa-x-rooms', [
        quick.querySelector('.room-info-bar'),
        weekRow?.parentElement,
        slots.length ? quick.querySelector('.booking-schedule-column') : null,
        ...labelled(/^活动时间/),
        ...labelled(/^预定人/).map(item => item.closest('.el-col') || item),
      ].filter(Boolean));
      syncPickers(quick);
      // 「选择共同预定人」的小按钮只留加号，文字放进提示里。
      // 有的活动室这一项叫「参与人员」，按钮是「选择参与人员」，做法一样。
      const picker = [...quick.querySelectorAll('.quick-book-form .el-button--small')].find(node => /选择(?:共同预定人|参与人员)/.test(actionLabel(node)));
      const pickerLabel = picker && actionLabel(picker).match(/选择(?:共同预定人|参与人员)/)[0];
      if (picker && picker.title !== pickerLabel) {
        picker.title = pickerLabel;
        picker.setAttribute('aria-label', pickerLabel);
        picker.classList.add('msa-plus');
      }
      const view = roomsToolbar(quick);
      const today = calendarDate(new Date());
      const { date, unavailable } = activeRoomDate(dates, periods, today);
      const rooms = roomList.some(item => item.code === current.code) || !current.code ? roomList : [current, ...roomList];
      fillRoomsToolbar(view, {
        mode: 'room', date, today, roomCode: current.code, rooms, dates, periods,
        openRoom: item => openRoom(item, date),
        openDate: value => {
          const url = roomsListAddress(value);
          openNativePath(url.pathname + url.search);
        },
      });
      if (!date || !slots.length) {
        view.key = '';
        roomStatus(view, dates.length && !date ? '正在加载所选日期…' : '');
        showRoomGrid(view);
        return;
      }
      const key = JSON.stringify([current, date, today, dates, slots]);
      if (view.key === key) return;
      view.key = key;
      roomStatus(view, unavailable ? '所选日期不在该教室的开放范围内。' : '');
      const grid = createRoomGrid(dates.length, slots.length * 2);
      grid.append(placeRoomCell(element('span', 'msa-daygrid__corner', '时段'), 1, 1, 1));
      dates.forEach((value, index) => {
        const [label, weekday] = roomDateLabel(value, today);
        const head = placeRoomCell(element('span', 'msa-daygrid__head'), 1, 1, index + 2);
        head.classList.toggle('is-current', value === date);
        head.append(element('span', 'msa-rooms__code', label), element('span', 'msa-daygrid__heading-note', weekday));
        grid.append(head);
      });
      slots.forEach((slot, rowIndex) => {
        // 时段写法和按时间查看一致：08:00–09:00。
        grid.append(placeRoomCell(element('span', 'msa-daygrid__hour', slot.label.replace(/\s*[-–~]\s*/, '–')), 2 + rowIndex * 2, 2, 1));
      });
      // 一列一列地画。每格先放底格（可选的是按钮）；已占用和已选的再盖一个圆角色块，
      // 上下相邻、内容相同的并成一块：同一个人连订两小时是一块，连选的时段也是一块。
      dates.forEach((value, index) => {
        const column = index + 2;
        let run;
        const flush = () => {
          if (!run) return;
          const block = placeRoomCell(element('span', `msa-daygrid__busy${run.picked ? ' msa-daygrid__busy--picked' : ''}`), run.row, run.span, column);
          if (run.picked) block.textContent = '已选';
          else {
            const [who, ...rest] = run.lines.length ? run.lines : ['已占用'];
            block.append(element('strong', '', who));
            if (rest.length) block.append(element('span', '', rest.join(' ')));
            block.title = run.lines.join(' · ');
          }
          grid.append(block);
          run = undefined;
        };
        slots.forEach((slot, rowIndex) => {
          const cell = slot.cells[index];
          const row = 2 + rowIndex * 2;
          const past = !cell.open && /已过期/.test(cell.text);
          const busy = !cell.open && !past && Boolean(cell.text) && !/^(预约|可预约|不可预约)$/.test(cell.text);
          if (cell.open) {
            const pick = placeRoomCell(button(`msa-daygrid__free${cell.picked ? ' is-picked' : ''}`, cell.picked ? '' : '可选'), row, 2, column);
            pick.dataset.slot = `${value} ${slot.label}`;
            pick.setAttribute('aria-pressed', String(cell.picked));
            pick.setAttribute('aria-label', `${roomDateLabel(value, today).join(' ')} ${slot.label}${cell.picked ? '，已选' : ''}`);
            pick.addEventListener('click', () => {
              const liveDates = headers();
              const liveRow = slotRows().find(node => cleanTitle(node.querySelector('.time-slot-cell').textContent) === slot.label);
              const liveCell = dayCells(liveRow, liveDates.length)[liveDates.indexOf(value)];
              liveCell?.querySelector('input[type="checkbox"]:not(:disabled)')?.click();
              rememberRoomDate(value);
            });
            grid.append(pick);
          } else {
            grid.append(placeRoomCell(element('span', busy ? 'msa-daygrid__cell' : 'msa-daygrid__off', busy ? '' : past ? '已过期' : '不可选'), row, 2, column));
          }
          const key = busy ? `busy ${cell.lines.join('|')}` : cell.open && cell.picked ? 'picked' : '';
          if (key && run?.key === key) run.span += 2;
          else {
            flush();
            if (key) run = { key, row, span: 2, picked: key === 'picked', lines: cell.lines };
          }
        });
        flush();
      });
      const selected = slots.reduce((total, slot) => total + slot.cells.filter(cell => cell.picked).length, 0);
      showRoomGrid(view, grid, [['free', '可选'], ['busy', '已占用'], ['off', '不可选'], ['picked', '已选']],
        selected ? `已选 ${selected} 个时段` : '');
    }

    /* ---------- 全院通讯录 ---------- */
    // 原站的表格（固定列宽、可拖列、自带滚动区）和翻页换成脚本画的一张表：读原站表里当前这一页的数据，
    // 排序和翻页转去点原站的表头和翻页按钮。上面的搜索、人员类型和查询仍是原站的控件。
    function syncDirectory(app) {
      const table = app.querySelector('.directory-system .directory-table');
      const card = table?.closest('.data-card');
      setNativeClasses(app, 'msa-x-dir', card ? [card] : []);
      if (!card) {
        nativePage.dir?.node.remove();
        nativePage.dir = undefined;
        return;
      }
      // 筛选行不放查询按钮：在搜索框里按回车，或者换了人员类型，就替用户点原站的「查询」。
      const filters = app.querySelector('.directory-system .search-card');
      const query = () => [...document.querySelectorAll('.directory-system .search-card button')]
        .find(action => actionLabel(action) === '查询')?.click();
      const name = filters?.querySelector('input.el-input__inner');
      if (name && !name.dataset.msaQuery) {
        name.dataset.msaQuery = 'true';
        name.placeholder = '搜索姓名，按回车查询';
        name.addEventListener('keydown', event => {
          if (event.key === 'Enter' && !event.isComposing) setTimeout(query, 0);
        });
      }
      const kind = cleanTitle(filters?.querySelector('.el-select__selected-item:not(.el-select__input-wrapper)')?.textContent);
      if (nativePage.dirKind !== undefined && kind !== nativePage.dirKind) setTimeout(query, 0);
      nativePage.dirKind = kind;
      const heads = [...table.querySelectorAll('.el-table__header-wrapper th')].map(cell => ({
        label: cleanTitle(cell.textContent),
        sortable: cell.classList.contains('is-sortable'),
        order: cell.classList.contains('ascending') ? '↑' : cell.classList.contains('descending') ? '↓' : '',
      }));
      const rows = [...table.querySelectorAll('.el-table__body-wrapper tbody tr')].map(row => [...row.children].map(cell => cleanTitle(cell.textContent)));
      const pager = card.querySelector('.el-pagination');
      const total = cleanTitle(pager?.querySelector('.el-pagination__total')?.textContent).match(/\d+/)?.[0] ?? '';
      const numbers = [...(pager?.querySelectorAll('.el-pager li') ?? [])].map(item => Number(cleanTitle(item.textContent))).filter(Boolean);
      const page = Number(cleanTitle(pager?.querySelector('.el-pager li.is-active')?.textContent)) || 1;
      const last = Math.max(page, ...numbers);
      const view = nativePage.dir ??= { node: element('section', 'msa-dir'), key: '' };
      if (!view.node.isConnected) card.before(view.node);
      const key = JSON.stringify([heads, rows, total, page, last]);
      if (view.key === key) return;
      view.key = key;
      const live = selector => document.querySelector(`.directory-system .data-card ${selector}`);
      // 序号一列不要：翻页、排序后它没有意义。
      const columns = heads.map((head, index) => index).filter(index => !/^序号$/.test(heads[index].label));
      // 列宽按列名给固定的比例，不随这一页的内容变。
      const weights = heads.map(head => /mail|邮箱/i.test(head.label) ? 6 : /类型|单位|部门/.test(head.label) ? 5 : 3);
      const weightSum = columns.reduce((sum, index) => sum + weights[index], 0) || 1;
      const grid = element('table', 'msa-table');
      const headRow = element('tr');
      headRow.append(...columns.map(index => {
        const head = heads[index];
        const cell = element('th', '', head.label.replace(/地址$/, ''));
        cell.scope = 'col';
        cell.style.width = `${weights[index] / weightSum * 100}%`;
        if (head.sortable) {
          const sort = button('msa-table__sort', `${cell.textContent}${head.order ? ` ${head.order}` : ''}`);
          sort.title = '点击排序';
          sort.addEventListener('click', () => document.querySelectorAll('.directory-system .directory-table .el-table__header-wrapper th')[index]?.click());
          cell.replaceChildren(sort);
        }
        return cell;
      }));
      const head = element('thead');
      head.append(headRow);
      const body = element('tbody');
      body.append(...rows.map(cells => {
        const row = element('tr');
        row.append(...columns.map(index => {
          const value = cells[index] ?? '';
          const cell = element('td');
          if (/^[^\s@]+@[^\s@]+$/.test(value)) cell.append(link(value, `mailto:${value}`, 'msa-table__mail'));
          else cell.textContent = value && value !== '-' ? value : '—';
          return cell;
        }));
        return row;
      }));
      grid.append(head, body);
      const wrap = element('div', 'msa-table-wrap');
      wrap.append(grid);
      const parts = [wrap];
      if (!rows.length) parts.push(element('p', 'msa-status', '没有符合条件的人员。'));
      const turner = element('nav', 'msa-pager');
      turner.setAttribute('aria-label', '分页');
      const turn = (label, selector, disabled) => {
        const control = button('msa-pager__button', label);
        control.disabled = disabled;
        control.addEventListener('click', () => live(selector)?.click());
        return control;
      };
      // 跳页：原站翻页里有这一页的页码就点它，没有就用原站的跳页输入框。
      const jump = pagerJump(number => {
        const numbered = [...document.querySelectorAll('.directory-system .data-card .el-pager li')]
          .find(item => Number(cleanTitle(item.textContent)) === number);
        if (numbered) { numbered.click(); return; }
        const field = live('.el-pagination__jump input');
        if (!field) return;
        field.value = String(number);
        field.dispatchEvent(new Event('input', { bubbles: true }));
        field.dispatchEvent(new Event('change', { bubbles: true }));
        field.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
      });
      jump.limit(last);
      turner.append(turn('上一页', '.el-pagination .btn-prev', page <= 1),
        element('span', 'msa-pager__label', `第 ${page} / ${last} 页${total ? ` · 共 ${total} 人` : ''}`),
        turn('下一页', '.el-pagination .btn-next', page >= last), jump.node);
      if (rows.length) parts.push(turner);
      view.node.replaceChildren(...parts);
    }

    // 待办事项管理：筛选和「添加事项」用原站的控件，列表由脚本读原站表里这一页的数据重画成一行一条。
    // 勾选完成、行上的操作、翻页都转去点原站对应的控件。
    function syncTodoPage(app) {
      const page = app.querySelector('.todo-list-page');
      const card = page?.querySelector('.todo-list-card');
      setNativeClasses(app, 'msa-x-todo', card ? [card, page.querySelector('.page-header')].filter(Boolean) : []);
      if (!card) {
        nativePage.todoPage?.node.remove();
        nativePage.todoPage = undefined;
        return;
      }
      const bar = page.querySelector('.action-bar');
      const search = () => [...page.querySelectorAll('.action-bar .left-actions button')].find(action => actionLabel(action) === '搜索')?.click();
      const field = bar?.querySelector('.left-actions input.el-input__inner');
      if (field && !field.dataset.msaQuery) {
        field.dataset.msaQuery = 'true';
        field.placeholder = '搜索事项，按回车查询';
        field.addEventListener('keydown', event => {
          if (event.key === 'Enter' && !event.isComposing) setTimeout(search, 0);
        });
      }
      const kind = cleanTitle(bar?.querySelector('.el-select__selected-item:not(.el-select__input-wrapper)')?.textContent);
      if (nativePage.todoKind !== undefined && kind !== nativePage.todoKind) setTimeout(search, 0);
      nativePage.todoKind = kind;

      const liveRows = () => [...document.querySelectorAll('.todo-list-page .todo-list-card .el-table__body-wrapper tbody tr.el-table__row')];
      const heads = [...card.querySelectorAll('.el-table__header-wrapper th')].map(cell => cleanTitle(cell.textContent));
      const column = label => heads.indexOf(label);
      const rows = liveRows().map(row => {
        const cells = [...row.children];
        const text = cells[column('事项名称')];
        const tick = text?.querySelector('input[type="checkbox"]');
        const status = cleanTitle(cells[column('状态')]?.textContent);
        return {
          title: cleanTitle(text?.querySelector('.todo-text-cell > span, .todo-text-cell span:not([class*="el-checkbox"])')?.textContent || text?.textContent),
          done: Boolean(tick?.checked) || /已完成/.test(status) || /completed|done/.test(row.className),
          canTick: Boolean(tick) && !tick.disabled,
          overdue: row.classList.contains('overdue-row'),
          tags: [...(cells[column('标签')]?.querySelectorAll('.el-tag') ?? [])].map(tag => cleanTitle(tag.textContent)).filter(Boolean),
          time: cleanTitle(cells[column('计划时间')]?.textContent),
          status,
          actions: [...(cells[column('操作')]?.querySelectorAll('button') ?? [])].map(action => ({ label: actionLabel(action), disabled: action.disabled })),
        };
      });
      const stats = [...card.querySelectorAll('.pagination-stats .stat-pill')]
        .map(pill => `${cleanTitle(pill.querySelector('.stat-pill__label')?.textContent)} ${cleanTitle(pill.querySelector('.stat-pill__value')?.textContent)}`);
      const pager = card.querySelector('.el-pagination');
      const numbers = [...(pager?.querySelectorAll('.el-pager li') ?? [])].map(item => Number(cleanTitle(item.textContent))).filter(Boolean);
      const current = Number(cleanTitle(pager?.querySelector('.el-pager li.is-active')?.textContent)) || 1;
      const last = Math.max(current, ...numbers);
      const view = nativePage.todoPage ??= { node: element('section', 'msa-todopage'), key: '' };
      if (!view.node.isConnected) card.before(view.node);
      const key = JSON.stringify([rows, stats, current, last]);
      if (view.key === key) return;
      view.key = key;

      const list = element('ul', 'msa-list');
      list.append(...rows.map((todo, index) => {
        const row = element('li', `msa-todo${todo.done ? ' is-done' : ''}`);
        // 左边的圆圈：勾上表示完成，转去点原站这一行的勾选框。
        const tick = button(`msa-todo__tick${todo.done ? ' is-on' : ''}`, '');
        tick.setAttribute('role', 'checkbox');
        tick.setAttribute('aria-checked', String(todo.done));
        tick.setAttribute('aria-label', `${todo.done ? '标为未完成' : '标为已完成'}：${todo.title}`);
        tick.title = todo.done ? '标为未完成' : '标为已完成';
        tick.disabled = !todo.canTick;
        tick.addEventListener('click', () => {
          const name = liveRows()[index]?.children[column('事项名称')];
          (name?.querySelector('label.el-checkbox') ?? name?.querySelector('input[type="checkbox"]'))?.click();
        });
        const main = element('div', 'msa-todo__main');
        main.append(element('span', 'msa-todo__title', todo.title || '（无标题）'));
        const note = element('span', 'msa-todo__desc');
        // 「待办」「已完成」左边的圆圈已经表达了，不再写一遍。
        const marks = [...new Set([...todo.tags, todo.status].filter(mark => mark && !/^(待办|已完成)$/.test(mark)))];
        if (todo.time && todo.time !== '-') note.append(element('time', '', todo.time));
        for (const mark of marks) note.append(element('span', `msa-todo__mark${/逾期/.test(mark) ? ' is-late' : ''}`, mark));
        if (note.childNodes.length) main.append(note);
        row.append(tick, main);
        const actions = element('span', 'msa-todo__actions');
        actions.append(...todo.actions.map((action, order) => {
          const control = button(`msa-link${/删除/.test(action.label) ? ' msa-link--quiet' : ''}`, action.label);
          control.disabled = action.disabled;
          control.addEventListener('click', () => liveRows()[index]?.children[column('操作')]?.querySelectorAll('button')[order]?.click());
          return control;
        }));
        if (todo.actions.length) row.append(actions);
        return row;
      }));
      const parts = rows.length ? [list] : [element('p', 'msa-status', '没有符合条件的待办事项。')];
      const live = selector => document.querySelector(`.todo-list-page .todo-list-card ${selector}`);
      const turn = (label, selector, disabled) => {
        const control = button('msa-pager__button', label);
        control.disabled = disabled;
        control.addEventListener('click', () => live(selector)?.click());
        return control;
      };
      if (last > 1) {
        const turner = element('nav', 'msa-pager');
        turner.setAttribute('aria-label', '分页');
        const jump = pagerJump(number => {
          const numbered = [...document.querySelectorAll('.todo-list-page .todo-list-card .el-pager li')]
            .find(item => Number(cleanTitle(item.textContent)) === number);
          if (numbered) { numbered.click(); return; }
          const input = live('.el-pagination__jump input');
          if (!input) return;
          input.value = String(number);
          input.dispatchEvent(new Event('input', { bubbles: true }));
          input.dispatchEvent(new Event('change', { bubbles: true }));
          input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
        });
        jump.limit(last);
        turner.append(turn('上一页', '.el-pagination .btn-prev', current <= 1),
          element('span', 'msa-pager__label', `第 ${current} / ${last} 页`),
          turn('下一页', '.el-pagination .btn-next', current >= last), jump.node);
        parts.push(turner);
      }
      if (stats.length) parts.push(element('p', 'msa-todopage__stats', stats.join(' · ')));
      view.node.replaceChildren(...parts);
    }

    function detachNativePage() {
      if (!nativePage) return;
      nativePage.root.classList.remove('msa-native', 'msa-workbench', 'msa-workbench-child', 'msa-x-workbench');
      nativePage.head?.node.remove();
      nativePage.todo?.node.remove();
      nativePage.todoPage?.node.remove();
      nativePage.wb?.node.remove();
      nativePage.rooms?.node.remove();
      nativePage.dir?.node.remove();
      nativePage.root.querySelectorAll('.msa-hidden').forEach(row => row.classList.remove('msa-hidden'));
      for (const className of [...hiddenClasses, 'msa-native-body']) setNativeClasses(nativePage.app, className, []);
      setNativeClasses(nativePage.root, 'msa-workbench-grid', []);
      setNativeClasses(document, 'msa-x-float', []);
      document.documentElement.classList.remove('msa-on-native');
      shell.remove();
      shell = nativePage = searchScope = undefined;
      accountActions = new Map();
    }

    // 原站页头里与统一页头重复的标题，以及因此变空的标题栏。
    function syncNativeTitles(app, title, heading, current = '') {
      const headers = [...app.querySelectorAll(nativeHeaders)].filter(node => !shell.contains(node));
      const titleNodes = new Set(heading && !heading.querySelector('a, button, input, [role="button"]') ? [heading] : []);
      // 内容里和页头标题同名的第一个小标题也是重复的。
      const repeated = [...app.querySelectorAll('h2, h3')].find(node => !node.closest('.msa-shell, .msa-pagehead, .el-overlay, .el-card__header, table')
        && !node.querySelector('a, button, input, [role="button"]'));
      if (repeated && [title, current].includes(cleanTitle(repeated.textContent))) titleNodes.add(repeated);
      for (const header of headers) {
        for (const node of header.querySelectorAll('h1, h2, .page-title, .app-title, .logo-text, .brand-title')) {
          const text = cleanTitle(node.textContent);
          const brand = /^Math\s*Smart$/i.test(text);
          if (!brand && text !== title) continue;
          const control = node.closest('a, button, [role="button"]') || node.querySelector('a, button, [role="button"]');
          if (!control) titleNodes.add(node);
          else if (brand && control.localName === 'a') {
            try {
              const destination = new URL(control.href || location.href, location.href);
              if (destination.origin === location.origin && normalizePath(destination.pathname) === '/schedule') titleNodes.add(control);
            } catch { /* 保留脚本不能识别的原站入口。 */ }
          }
        }
      }
      const unusable = headers.filter(header => {
        const controls = [...header.querySelectorAll('a, button, input, textarea, select, [role="button"]')];
        if (controls.some(control => !titleNodes.has(control) && !control.classList.contains('msa-x-control'))) return false;
        let text = cleanTitle(header.textContent);
        const replaced = [...new Set([...titleNodes, ...header.querySelectorAll('.msa-x-control')])].filter(node => header.contains(node));
        for (const node of replaced) text = text.replace(cleanTitle(node.textContent), '').trim();
        return Boolean(!text && replaced.length) || text === title || /^Math\s*Smart$/i.test(text);
      });
      setNativeClasses(app, 'msa-x-title', titleNodes);
      setNativeClasses(app, 'msa-x-titlebar', unusable);
    }

    function nativeParentAction(app) {
      return [...app.querySelectorAll(moduleHeaders)].flatMap(header => [...header.querySelectorAll('button')])
        .find(action => /^(?:返回上级|返回上一级)$/.test(actionLabel(action))) || floatingAction('返回上一级');
    }

    function shortcutItems(group) {
      return [...group.children].filter(item => item.matches(shortcutTypes) || item.querySelector('a, button, [role="link"], [role="button"]'));
    }

    function sharedContainer(app, first, second) {
      for (let node = first?.parentElement; node && node !== app; node = node.parentElement) {
        if (node.contains(second)) return node;
      }
    }

    function nativeSearchInput(root, moduleSearch = false) {
      return [...root.querySelectorAll('input')].find(input => !shell?.contains(input) && !input.disabled && !input.readOnly
        && (moduleSearch ? /(?:搜索|检索).*模块/.test(input.placeholder || '')
          : input.type === 'search' || (input.type === 'text' && /搜索|检索/.test(input.placeholder || ''))));
    }

    // 只有独占一块区域的原站搜索框才移交给页头；混在多条件筛选里的保留原位。
    function dedicatedSearch(root, search, submit) {
      if (!search) return;
      const filterControls = 'select, textarea, .el-select, .el-date-editor, .el-cascader';
      let source = search.closest('.el-input') || search;
      for (let parent = source.parentElement; parent && parent !== root; parent = parent.parentElement) {
        const others = [...parent.querySelectorAll(`${actionElements}, ${filterControls}`)]
          .filter(action => action !== search && action !== submit && !source.contains(action));
        // 和下拉、日期等筛选条件排在同一行的搜索框属于那一行筛选，留在原位。
        if (others.some(node => node.matches(`${filterControls}, input:not([type="radio"], [type="checkbox"], [type="hidden"])`)
          && (node.closest(`${filterControls}, .el-input, .el-form-item`) || node).parentElement === parent)) return;
        if (others.length) break;
        if (!/^(?:搜索|查询|检索|)$/.test(cleanTitle(parent.textContent)) || parent.querySelector('h1, h2, h3, table, ul')) break;
        source = parent;
      }
      return source;
    }

    function updateNativeSearch(value, submit = false) {
      const input = nativePage.search;
      if (input.value !== value) {
        input.value = value;
        input.dispatchEvent(new Event('input', { bubbles: true }));
      }
      if (submit) {
        input.dispatchEvent(new Event('change', { bubbles: true }));
        nativePage.submit?.click();
      }
    }

    function nativeWelcomeBanner(root, greeting, search) {
      const banner = greeting?.closest('.welcome-banner, .welcome-header');
      if (banner && !banner.contains(search)) return banner;
      for (let node = greeting?.parentElement; node && node !== root && !node.contains(search); node = node.parentElement) {
        if (node.querySelector('.welcome-actions')) return node;
      }
    }

    function syncFloatingBack(workbench, parent) {
      const wraps = [...document.querySelectorAll('.floating-back-wrap')].filter(wrap => {
        const actions = [...wrap.querySelectorAll('.action-segment')];
        return actions.length && actions.every(action => {
          const label = actionLabel(action);
          return label === '返回首页' || label === '返回工作台' || ((workbench || parent) && label === '返回上一级');
        });
      });
      setNativeClasses(document, 'msa-x-float', wraps);
    }

    function syncNativePage(route, path, router) {
      if (!isEnabled() || isAuthPath(path)) { detachNativePage(); return; }
      const app = document.querySelector('#app');
      if (!app) { detachNativePage(); return; }
      const withinSchedule = /^\/schedule\/.+/.test(path);
      const original = app.querySelector(pageHeaders);
      const heading = original?.querySelector('h1, h2, .page-title, .title')
        || [...app.querySelectorAll('.page-title, main h1, h1')].find(node => !node.closest('.msa-shell, .msa-pagehead')
          && !/^Math\s*Smart$/i.test(cleanTitle(node.textContent)));
      const workspaceRoot = app.querySelector(workspaceRoots);
      const routeTitle = typeof route?.meta?.title === 'string' ? cleanTitle(route.meta.title) : '';
      const greeting = /^欢迎(?:回来|您)?[\s，,:：]|[，,]\s*欢迎/.test(cleanTitle(heading?.textContent)) ? heading
        : [...app.querySelectorAll('.welcome-title')].find(node => !node.closest('.student-container'));
      const moduleSearch = nativeSearchInput(app, true);
      const workbenchLanding = greeting && moduleSearch && !app.querySelector('.student-container');
      if (workbenchLanding || (!workbenchPath && isWorkbenchLabel(heading?.textContent))) workbenchPath = path;
      const workbench = Boolean(workbenchPath && path === workbenchPath);
      const child = isWorkbenchChild(path);
      const returnToWorkbench = nativeWorkbench();
      const cameFromHome = !workbench && !child && homeOrigins.get(path);
      // 直接打开或刷新业务页时没有来源记录，凭原站的业务页头识别。
      const moduleShell = app.querySelector(moduleHeaders);
      if (!withinSchedule && !workbench && !child && !returnToWorkbench && !cameFromHome && !moduleShell) { detachNativePage(); return; }
      // 标题取页面自己的大标题；大标题是问候语（里面有姓名）时改用路由里的标题。开头的表情符号去掉。
      const pageHeading = heading !== greeting ? heading : undefined;
      // 页面没有大标题时用业务菜单里选中的那一项，再没有才用路由标题。
      const sideMenu = app.querySelector('.main-layout > .main-content > .sidebar, .module-shell > .shell-body > .side-menu, .me-sidebar .me-menu');
      const menuItems = sideMenu ? sideMenu.querySelectorAll('.el-menu-item').length : 0;
      const menuTitle = menuItems >= 2 ? cleanTitle(sideMenu.querySelector('.el-menu-item.is-active')?.textContent) : '';
      // 标题是业务名（原站面包屑「平台 / 业务 / 页面」的中间一项）；业务有多个页面时，当前页面显示在右侧的切换里。
      const trail = [...(moduleShell?.querySelectorAll('.el-breadcrumb__inner') ?? [])].map(node => cleanTitle(node.textContent)).filter(Boolean);
      const moduleName = trail.length >= 3 ? trail[trail.length - 2] : '';
      const title = (workbench ? '工作台' : moduleName || cleanTitle(pageHeading?.textContent) || menuTitle || routeTitle)
        .replace(/^[^\p{L}\p{N}（(《【「]+/u, '');
      if (!title) { detachNativePage(); return; }
      // 平台页不再单独出现：工作台用标签筛选平台，进到平台页就回工作台并选中对应标签。
      if (workbenchPath && path.startsWith(`${workbenchPath}/category/`) && router?.replace) {
        detachNativePage();
        workbenchFilter = title;
        router.replace(workbenchPath).catch(() => {});
        return;
      }
      // 业务页一律以 #app 为根，由顶层区块承担版式；否则内容里有没有标题会让同一种页面排成两个样子。
      const root = (workbenchLanding && sharedContainer(app, greeting, moduleSearch)) || workspaceRoot
        || (moduleShell ? app : heading?.closest('main, .page-container, .main-content, .el-main')) || original?.parentElement || app;
      if (nativePage?.root !== root || nativePage.path !== path) {
        detachNativePage();
        nativePage = { root, path, app, rows: [] };
        shell = buildShell();
        shell.classList.add('msa-shell--native');
        root.classList.add('msa-native');
        document.documentElement.classList.add('msa-on-native');
      }
      if (shell.parentElement !== app) app.prepend(shell);
      // 没有专属容器的业务页直接挂在 #app 下，逐个约束这些顶层区块的宽度。
      setNativeClasses(app, 'msa-native-body', root === app
        ? [...app.children].filter(node => node !== shell && !node.matches(`${nativeLayers}, .msa-pagehead, .msa-wb`)) : []);

      // 直接打开或刷新的业务页没有来源记录，带原站业务页头的都归在工作台下。
      const destination = workbenchParent(route, path)
        || (!cameFromHome && moduleShell && !workbench && path !== '/me' ? workbenchPath : undefined);
      const origin = (!destination && cameFromHome) || undefined;
      const parent = !workbench && Boolean(destination || child || returnToWorkbench || origin || nativeParentAction(app));
      const previous = Boolean(parent && (destination || nativeParentAction(app)));
      nativePage.destination = destination;
      nativePage.previous = previous;
      // 工作台由脚本重新排版；读不出模块时退回原站的版面。
      const replaced = workbench && syncWorkbench(root);
      root.classList.toggle('msa-x-workbench', replaced);
      if (replaced) {
        nativePage.head?.node.remove();
        nativePage.head = undefined;
        syncTodoCard();
      } else {
        nativePage.head ??= createPageHead('msa-card msa-pagehead--bar');
        if (nativePage.head.node.previousElementSibling !== shell) shell.after(nativePage.head.node);
        const toWorkbench = {
          label: '工作台',
          action: () => {
            if (workbenchPath) openNativePath(workbenchPath);
            else openWorkbench(nativeWorkbench());
          },
        };
        // 个人中心是账户菜单下的顶层页面，没有上级。
        const crumbs = !parent || path === '/me' ? []
          : origin ? [{ label: views[originView(origin)], action: async () => { if (!await navigate(new URL(origin))) location.assign(origin); } }]
          : destination ? [toWorkbench]
          : withinSchedule ? [{ label: '首页', action: () => openNativePath('/schedule') }]
          : previous ? [{ label: '上一级', action: () => nativeParentAction(app)?.click() }]
          : [toWorkbench];
        nativePage.head.set({ title, crumbs });
        nativePage.head.switcher(menuItems >= 2 ? [...sideMenu.querySelectorAll('.el-menu-item')].map(node => ({
          label: cleanTitle(node.textContent),
          group: cleanTitle(node.closest('.el-sub-menu')?.querySelector('.el-sub-menu__title')?.textContent),
          current: node.classList.contains('is-active'),
          action: () => node.click(),
        })).filter(option => option.label && option.label !== '退出登录') : []);
      }
      root.classList.toggle('msa-workbench', workbench);
      root.classList.toggle('msa-workbench-child', parent);
      nativePage.greeting = greeting;
      const search = workbench && moduleSearch ? moduleSearch : nativeSearchInput(root);
      const banner = workbench ? nativeWelcomeBanner(root, greeting, search) : undefined;
      nativePage.welcome = banner;
      syncAccount();
      // 标题换成业务名以后，页面自己的大标题只有和标题或当前页面同名时才算重复。
      const repeatsHead = [title, menuTitle].includes(cleanTitle(pageHeading?.textContent));
      syncNativeTitles(app, title, workbench ? heading : !moduleName || repeatsHead ? pageHeading : undefined, menuTitle);
      // 业务页自己的侧栏不显示：它的菜单在目录行右侧的切换里。
      setNativeClasses(app, 'msa-x-sidemenu', sideMenu ? [sideMenu] : []);

      if (!workbench) { syncRooms(app); syncDirectory(app); syncTodoPage(app); }

      const controls = search?.closest('.search-bar, .search-form, .search-card, [role="search"], .filter-bar, form') || search?.parentElement;
      const submit = [...(controls?.querySelectorAll('button') ?? [])]
        .find(action => /^(搜索|查询|检索)$/.test(cleanTitle(action.textContent)));
      const searchSource = dedicatedSearch(root, search, submit);
      const searchGroup = controls && controls !== root ? controls : null;
      const relocatedSearch = searchSource && (!searchGroup || searchSource.contains(searchGroup));
      nativePage.search = relocatedSearch ? search : undefined;
      nativePage.submit = relocatedSearch ? submit : undefined;
      setNativeClasses(app, 'msa-x-search', relocatedSearch ? [searchSource] : []);
      const hideBanner = banner && [...banner.querySelectorAll(actionElements)].every(control => control.classList.contains('msa-x-control'));
      setNativeClasses(app, 'msa-x-banner', hideBanner ? [banner] : []);
      syncFloatingBack(workbench, parent);

      let groups = workbench && !replaced ? [...root.querySelectorAll(workspaceGroups)] : [];
      if (workbench && !replaced && !groups.length) {
        groups = [...root.querySelectorAll('[class$="-grid"], [class$="-cards"]')].filter(group => shortcutItems(group).length >= 2);
      }
      setNativeClasses(root, 'msa-workbench-grid', groups);
      const shortcuts = groups.flatMap(shortcutItems);
      const tables = [...root.querySelectorAll('table tbody tr')];
      nativePage.rows = [...new Set(workbench && shortcuts.length ? shortcuts : tables)];
      if (replaced) {
        nativePage.search = nativePage.submit = undefined;
        setSearch(path, '搜索应用');
      } else {
        // 业务页只有在原站有独立的搜索框时才显示页头搜索，否则各页有的有、有的没有。
        setSearch(path, `在${title}中搜索`, Boolean(search ? relocatedSearch : workbench && nativePage.rows.length), search?.value);
        if (nativePage.search) {
          updateNativeSearch(part('.msa-search input').value);
          setStatus('');
        }
      }
      syncNavigation(null);
      updateSearch();
    }

    /* ---------- 同步 ---------- */
    // 换页时先盖住页面、显示「加载中」，等脚本把这一页排好再露出来，免得先闪一下原站的样子。
    // 只在路径变化时盖；同一页里的操作（换周、开弹窗、翻页）不盖。最多盖 0.8 秒，认不出的页面也会露出来。
    let waitPath, waitReveal, waitLimit;
    function endWait() {
      clearTimeout(waitReveal);
      clearTimeout(waitLimit);
      waitReveal = undefined;
      document.documentElement.classList.remove('msa-wait');
    }
    function beginWait() {
      clearTimeout(waitLimit);
      clearTimeout(waitReveal);
      waitReveal = undefined;
      document.documentElement.classList.add('msa-wait');
      waitLimit = setTimeout(endWait, 800);
    }
    function sync() {
      const root = document.documentElement;
      const path = normalizePath(location.pathname);
      if (path !== waitPath) {
        waitPath = path;
        if (isEnabled()) beginWait();
      }
      syncPage();
      if (!root.classList.contains('msa-wait')) return;
      const drawn = home ? true
        : nativePage ? (path.startsWith('/activity-room') ? Boolean(document.querySelector('.msa-rooms'))
          : path.startsWith('/directory') ? Boolean(document.querySelector('.msa-dir'))
          : path === '/schedule/todo-list' ? Boolean(document.querySelector('.msa-todopage')) : true)
        : isAuthPath(path);
      if (!root.classList.contains('msa')) endWait();
      // 排好后稍等一下就露出。不等页面安静下来：有的页面一直在变，那样会一直等到上限。
      else if (drawn && !waitReveal) waitReveal = setTimeout(endWait, 50);
    }

    function syncPage() {
      const router = siteRouter();
      if (router?.afterEach && router !== watchedRouter) {
        router.afterEach((to, from, failure) => {
          const source = normalizePath(from.path);
          const target = normalizePath(to.path);
          if (!failure) {
            if (roomHandoff && new URL(to.fullPath, location.origin).href !== roomHandoff.href) keepRoomHandoff();
            if (openingRoom) {
              const { code, date, from: roomSource } = openingRoom;
              openingRoom = undefined;
              if (from.fullPath === roomSource && target === '/activity-room/quick-book'
                && to.query?.clickedDate === date && typeof to.query.roomId === 'string') {
                roomIds = { ...roomIds, [code]: to.query.roomId };
                store?.set('roomIdsByCode', roomIds);
              }
            }
          }
          if (!failure && (source === workbenchPath || isWorkbenchChild(source)) && target !== '/schedule' && !isAuthPath(target)) {
            workbenchChildren.add(target);
            homeOrigins.delete(target);
          } else if (!failure && source === '/schedule' && target !== source && target !== workbenchPath
            && !isAuthPath(target) && homeUrl) {
            // 从首页的常用服务或待办点进去的业务页归在工作台下，不记来源；从其他视图进去的回到来时的视图。
            if (originView(homeUrl) === 'home') homeOrigins.delete(target);
            else homeOrigins.set(target, homeUrl);
            workbenchChildren.delete(target);
          }
          schedule();
        });
        watchedRouter = router;
      }
      const route = router?.currentRoute?.value;
      const path = normalizePath(route?.path || location.pathname);
      if (redirectLegacyBoard(router, route, normalizePath(location.protocol === 'file:' ? path : location.pathname))) return;
      if (isEnabled()) findWorkbench(router, route, path);
      // 没有设计过的页面：摘掉根上的 msa 类，所有样式随之失效，页面就是原站的样子。
      const designed = isHomePage() || isAuthPath(path) || /^\/(?:subsystem-selection|workbench|workspace|dashboard)(?:\/|$)/i.test(path) || Boolean(workbenchPath && (path === workbenchPath || path.startsWith(`${workbenchPath}/`)))
        || designedPages.some(prefix => path === prefix || path.startsWith(`${prefix}/`));
      document.documentElement.classList.toggle('msa', isEnabled() && designed);
      if (isEnabled() && !designed) {
        detach();
        detachNativePage();
        return;
      }
      const candidate = isEnabled() && isHomePage() && document.querySelector('.student-container');
      if (!candidate) {
        detach();
        syncNativePage(route, path, router);
        return;
      }
      detachNativePage();
      homeUrl = location.href;
      if (candidate !== home) {
        detach();
        home = candidate;
        homeLayout = new ResizeObserver(layoutHome);
        homeTitle = document.title;
        shell = buildShell();
        home.classList.add('msa-home');
        document.documentElement.classList.add('msa-on-home');
        noticeApi.listNotices().then(list => {
          if (home !== candidate) return;
          noticeIndex = list;
          schedule();
        }).catch(() => {});
      }
      const app = document.querySelector('#app');
      const host = app?.contains(home) ? app : home.parentElement;
      if (host && shell.parentElement !== host) host.prepend(shell);

      const picked = currentNotice();
      const view = currentView();
      const noticeBoard = Object.hasOwn(boards, view);
      home.classList.toggle('msa-home--detail', Boolean(picked));
      home.classList.toggle('msa-home--board', !picked && noticeBoard);
      syncAccount();
      setSearch(view, view === 'home' ? (picked ? '在通知、报告与服务中搜索' : '搜索通知、报告与服务') : `在${views[view]}中搜索`);
      syncNavigation(view, picked);
      tagSections();

      if (picked) {
        closeBoard();
        const key = JSON.stringify([picked, view]);
        if (key !== articleKey) renderArticle(picked, key, view);
        return;
      }
      const wasReading = Boolean(article);
      article?.remove();
      article = articleKey = undefined;
      const title = view === 'home' ? homeTitle : `${views[view]} · MathSmart`;
      if (document.title !== title) document.title = title;
      if (noticeBoard) {
        if (board?.view !== view) renderBoard(view);
        updateSearch();
        return;
      }
      closeBoard();
      syncToday();
      syncHomeTodos();
      const content = home.querySelector('.student-main-content');
      if (loadSeminars && optionOn('seminars') && content && !content.querySelector('.msa-seminars')) {
        const section = createSeminarSection(loadSeminars);
        const firstNotice = content.querySelector('.notice-section');
        if (firstNotice) firstNotice.after(section);
        else content.append(section);
        tagSections();
      }
      decorateNotices();
      updateSearch();
      if (wasReading) restoreNoticePosition();
    }

    let lightPending = false;
    function scheduleLight() {
      if (pending || lightPending) return;
      lightPending = true;
      requestAnimationFrame(() => {
        lightPending = false;
        const quick = document.querySelector('.quick-book-page');
        if (!pending && isEnabled() && shell && quick) syncPickers(quick);
      });
    }

    function schedule() {
      if (pending) return;
      pending = true;
      requestAnimationFrame(() => { pending = false; sync(); });
    }

    document.addEventListener('click', event => {
      if (!shell || !(event.target instanceof Element)) return;
      if (event.isTrusted) workbenchVisit = undefined;
      if (!event.target.closest('.msa-account')) closeAccount();
      if (!event.target.closest('.msa-nav__group')) { setNoticeMenu(false); setLinksMenu(false); }
      if (!event.target.closest('.msa-switch')) closeSwitcher();
      // 首页通知整行可点，由脚本打开阅读页，原站的弹窗不再出现。
      const card = event.target.closest('.msa-row');
      const anchor = card?.querySelector('.msa-row__link');
      if (!anchor || !home?.contains(card) || card.closest('.msa-list')) return;
      event.stopPropagation();
      openNotice(event, anchor);
    }, true);

    document.addEventListener('keydown', event => {
      if (event.key !== 'Escape' || !shell) return;
      if (openSwitcher) {
        event.preventDefault();
        closeSwitcher(true);
      } else if (part('#msa-account-menu').hidden === false) {
        event.preventDefault();
        closeAccount(true);
      } else if (part('#msa-notice-menu').hidden === false) {
        event.preventDefault();
        setNoticeMenu(false);
      }
    });

    wideBoard.addEventListener('change', schedule);
    addEventListener('resize', schedule);

    if (document.documentElement) applyPageWidth();
    if (isEnabled() && document.documentElement) beginWait();

    function watch() {
      new MutationObserver(records => {
        // 变化全在弹窗里面时走轻的那条路，页面本身没变，不用整页重新对。
        const inside = records.every(record => {
          const node = record.target.nodeType === 1 ? record.target : record.target.parentElement;
          return Boolean(node?.closest?.('.el-overlay'));
        });
        if (inside) scheduleLight();
        else schedule();
      }).observe(document.body, { childList: true, subtree: true, characterData: true });
      sync();
    }
    window.addEventListener('popstate', schedule);
    window.addEventListener('resize', schedule);
    if (document.body) watch();
    else document.addEventListener('DOMContentLoaded', watch, { once: true });
    return sync;
  }

  // 公告正文来自接口的 HTML。只保留排版相关的标签，去掉脚本、样式和外站图片。
  function appendNoticeBody(target, html) {
    const template = document.createElement('template');
    template.innerHTML = String(html || '');
    const allowed = new Set('p div span h1 h2 h3 h4 h5 h6 br hr strong b em i u s sub sup blockquote pre code ul ol li dl dt dd table caption thead tbody tfoot tr td th a img'.split(' '));
    const blocked = new Set(['script', 'style', 'template', 'iframe', 'object', 'embed', 'noscript', 'svg', 'math']);

    function safeUrl(value, image = false) {
      if (!value) return;
      try {
        const url = new URL(value, location.href);
        if (image && url.origin !== location.origin) return;
        if (url.protocol === 'http:' || url.protocol === 'https:' || (!image && url.protocol === 'mailto:')) return url.href;
      } catch { /* 无效地址保留正文文字。 */ }
    }

    function append(parent, node) {
      if (node.nodeType === 3) { parent.append(document.createTextNode(node.textContent)); return; }
      if (node.nodeType !== 1 || blocked.has(node.localName)) return;
      if (!allowed.has(node.localName)) {
        node.childNodes.forEach(child => append(parent, child));
        return;
      }
      const clean = document.createElement(node.localName);
      if (node.localName === 'a') {
        const href = safeUrl(node.getAttribute('href'));
        if (href) clean.href = href;
      }
      if (node.localName === 'img') {
        const src = safeUrl(node.getAttribute('src'), true);
        if (!src) return;
        clean.src = src;
        clean.alt = node.getAttribute('alt') || '';
        clean.loading = 'lazy';
      }
      for (const name of ['rowspan', 'colspan', 'start', 'width', 'height']) {
        const value = node.getAttribute(name);
        if (/^\d{1,4}$/.test(value || '')) clean.setAttribute(name, value);
      }
      node.childNodes.forEach(child => append(clean, child));
      parent.append(clean);
    }

    template.content.childNodes.forEach(child => append(target, child));
  }

  function installCaptureCommands(isEnabled) {
    const key = 'msa.debug-captures.v1';
    const sessionKey = 'msa.capture-flow.v1';
    const limit = 192;
    let observer;
    let timer;
    let deadline;

    function readFlow() {
      try { return JSON.parse(sessionStorage.getItem(sessionKey)); } catch { return null; }
    }

    function saveFlow(flow) {
      sessionStorage.setItem(sessionKey, JSON.stringify(flow));
    }

    function record(captures, flow, edge) {
      const app = document.querySelector('#app');
      if (!app?.children.length) return;
      const capture = collectPortalCapture(app, isEnabled());
      const last = captures.at(-1);
      if (flow && !edge && last?.flow === flow.id && capture.key === last.key
        && String(capture.scroll) === String(last.scroll)
        && JSON.stringify(capture.roots) === JSON.stringify(last.roots)) return last;
      capture.id = `capture-${Date.now()}-${captures.length}-${Math.random().toString(36).slice(2, 7)}`;
      if (flow) capture.flow = flow.id;
      if (edge) capture.from = edge;
      captures.push(capture);
      GM_setValue(key, captures.slice(-limit));
      return capture;
    }

    function finishStep() {
      observer?.disconnect();
      observer = undefined;
      clearTimeout(timer);
      const flow = readFlow();
      if (!flow?.pending) return;
      const capture = record(GM_getValue(key, []), flow, flow.pending);
      if (capture) flow.current = capture.id;
      delete flow.pending;
      saveFlow(flow);
    }

    function waitForPage() {
      observer?.disconnect();
      deadline = Date.now() + 4000;
      function settle() {
        clearTimeout(timer);
        timer = setTimeout(finishStep, Math.max(0, Math.min(700, deadline - Date.now())));
      }
      if (document.body) {
        observer = new MutationObserver(settle);
        observer.observe(document.body, { childList: true, characterData: true, subtree: true });
      }
      settle();
    }

    function finishLoading() {
      if (readFlow()?.pending) waitForPage();
    }

    function recordClick(event) {
      if (!event.isTrusted || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const flow = readFlow();
      if (!flow) return;
      let control = event.target instanceof Element && event.target.closest(captureControls);
      let label = captureAction(control);
      while (control && !label) {
        control = control.parentElement?.closest(captureControls);
        label = captureAction(control);
      }
      if (!label) return;
      const app = document.querySelector('#app');
      if (!app) return;
      const ref = captureRef(captureRoots(app), control);
      if (!ref) return;
      if (flow.pending) finishStep();
      const current = readFlow();
      const before = record(GM_getValue(key, []), current);
      if (!before) return;
      current.pending = { id: before.id, ref, label };
      saveFlow(current);
      waitForPage();
    }

    GM_registerMenuCommand('开始录制只读页面流程', () => {
      if (readFlow()) { alert('当前标签页正在录制。'); return; }
      const flow = { id: `flow-${Date.now()}` };
      const capture = record(GM_getValue(key, []), flow);
      if (!capture) { alert('页面尚未加载完成。'); return; }
      flow.current = capture.id;
      saveFlow(flow);
      alert('开始录制。可以点击通知、工作台入口和返回按钮。');
    });
    GM_registerMenuCommand('结束页面流程录制', () => {
      if (!readFlow()) { alert('当前标签页没有正在录制的流程。'); return; }
      finishStep();
      sessionStorage.removeItem(sessionKey);
      alert('录制结束。可通过「下载页面调试快照」导出。');
    });
    GM_registerMenuCommand('采集当前页面结构', () => {
      const captures = GM_getValue(key, []);
      if (!record(captures, null)) { alert('页面尚未加载完成。'); return; }
      alert(`已采集当前页面。现有 ${Math.min(captures.length, limit)} 份快照。`);
    });
    GM_registerMenuCommand('下载页面调试快照', () => {
      if (readFlow()?.pending) finishStep();
      const captures = GM_getValue(key, []);
      if (!captures.length) { alert('请先采集页面结构。'); return; }
      const blob = new Blob([JSON.stringify({ format: 'mathsmart-layout/v1', captures }, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const download = document.createElement('a');
      download.href = url;
      download.download = 'mathsmart-layout-captures.json';
      document.body.append(download);
      download.click();
      download.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10_000);
    });
    document.addEventListener('click', recordClick, true);
    window.addEventListener('popstate', () => {
      const flow = readFlow();
      if (!flow?.current || flow.pending) return;
      flow.pending = { id: flow.current, label: '浏览器返回或前进' };
      saveFlow(flow);
      waitForPage();
    });
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', finishLoading, { once: true });
    else finishLoading();
  }

  const captureControls = 'a, button, [role="button"], .notice-item-student, .notice-item, .msa-list .msa-row, .el-card, .platform-card, .category-card, .system-card, .quick-entry, .quick-item, .service-item, .action-segment, [class*="more"]';
  const captureModuleNames = new Set('全院通讯录|师生访谈|学生活动室预约|奖励奖学金|综合测评|优秀毕业生|毕业生管理|离校管理|出国交流资助/出访审批|博士生工位管理|博士生资格考试|助教系统|预约谈话|奖学金申请|综测打分|出国交流申请|活动室预约|离校系统'.split('|'));

  function captureAction(node) {
    if (!node) return;
    const text = node.textContent.trim().replace(/\s+/g, '');
    const names = /^(?:MathSmart|首页|通知公告|办事服务|我的待办|工作台|教务信息|学院通知|学生园地|全部通知|通用办公平台|学工事务平台|教学业务平台|搜索|阅读更多|(?:查看(?:全部|所有|更多)|更多|全部)(?:通知|教务信息|学院通知|学生园地|公告)?|返回(?:上一级|上页|首页|工作台|教务信息|学院通知|学生园地|全部通知|办事服务|我的待办))$/i;
    if (names.test(text)) return text;
    if (captureModuleNames.has(text) || /^(?:关闭|返回上级|查看预约|个人中心)$/.test(text)) return text;
    if (node.classList.contains('msa-nav__toggle')) return '展开通知栏目';
    if (node.classList.contains('msa-account__trigger')) return '展开账户菜单';
    if (node.closest('.notice-item-student, .notice-item, .msa-row')) return '打开通知';
    if (node.closest('.platform-card, .category-card, .system-card, .quick-entry, .quick-item, .service-item, .msa-workbench-grid')
      || /^(通用办公平台|学工事务平台|教学业务平台)/.test(text)) return '打开业务入口';
  }

  function captureRoots(app) {
    const selector = '.floating-back-wrap, .el-overlay, [role="dialog"]';
    return [app, ...[...document.querySelectorAll(selector)]
      .filter(node => !app.contains(node) && !node.parentElement?.closest(selector))];
  }

  function captureRef(roots, control) {
    const index = roots.findIndex(root => root.contains(control));
    if (index < 0) return;
    const path = [];
    for (let node = control; node !== roots[index]; node = node.parentElement) {
      path.unshift([...node.parentElement.childNodes].indexOf(node));
    }
    return [index, ...path].join('.');
  }

  function collectPortalCapture(app, enabled) {
    const unsafePage = typeof unsafeWindow === 'undefined' ? window : unsafeWindow;
    const router = unsafePage.document.querySelector('#app')?.__vue_app__?.config?.globalProperties?.$router;
    const current = router?.currentRoute?.value;
    const patterns = (current?.matched || []).map(record => record.path).filter(path => typeof path === 'string');
    const query = new URLSearchParams(location.search);
    const view = query.get('msa-view');
    const category = /^(?:academic-info-student|college-notice-student|student-garden-student)$/.test(query.get('category') || '') ? query.get('category') : undefined;
    const notice = query.has('msa-notice') || query.has('msa-title')
      || Boolean(app.querySelector('.el-dialog .notice-detail')?.getClientRects().length);
    const mode = enabled ? 'art' : 'native';
    const labels = /^(?:MathSmart|首页|通知公告|办事服务|我的待办|工作台|教务信息|学院通知|学生园地|全部通知|学术报告|搜索|查询|检索|旧内网|学院邮箱|学院官网|个人中心|退出登录|登录|通用办公平台|学工事务平台|教学业务平台|快速入口|我的收藏|常用服务|总通知数|本周新增|阅读更多|返回\s*(?:上一级|上页|首页|工作台)|搜索(?:模块名称|通知标题)?[…\.]*|(?:查看(?:全部|所有|更多)|更多|全部)(?:通知|教务信息|学院通知|学生园地|公告)?)$/i;
    const layoutTokens = /header|card|nav|banner|grid|list|layout|search|filter|workbench|workspace|notice|section|wrapper|container|floating|dialog|form|menu|toolbar|sidebar|content|page/;
    const properties = ['display', 'position', 'visibility', 'overflow', 'box-sizing', 'width', 'max-width', 'height', 'min-height', 'padding', 'margin', 'gap', 'grid-template-columns', 'flex-direction', 'flex-wrap', 'align-items', 'justify-content', 'text-align', 'font-size', 'line-height', 'font-weight', 'background-color', 'color', 'border-radius', 'border-width', 'border-style', 'border-color', 'background-image', 'top', 'right', 'bottom', 'left', 'z-index'];
    let remaining = 2600;
    let truncated = false;

    function routePath(path) {
      return path.split('/').map(part => !part || (/^[a-z][a-z0-9_:-]{0,39}$/i.test(part) && !/\d{4}|[a-f0-9]{16}/i.test(part)) ? part : ':id').join('/');
    }

    function label(value) {
      const text = String(value ?? '').trim().replace(/\s+/g, ' ');
      if (/^欢迎(?:回来|您)?[\s，,:：]/.test(text)) return '欢迎回来，示例用户';
      if (/^(?:在(?:首页|工作台|全部通知|教务信息|学院通知|学生园地|办事服务|我的待办)中)?搜索(?:通知、报告与服务)?$/.test(text)) return text;
      return labels.test(text) || captureModuleNames.has(text) || /^(?:关闭|返回上级|查看预约|该模块暂未开放)$/.test(text) ? text : undefined;
    }

    function nodeRecord(node, depth, ref) {
      if (remaining <= 0 || depth > 48) { truncated = true; return; }
      remaining--;
      if (node.nodeType === 3) return node.textContent.trim() ? { text: label(node.textContent) || '〔示例文本〕' } : undefined;
      if (node.nodeType !== 1 || /^(script|style|template|iframe|object|embed|noscript)$/.test(node.localName)) return;
      const classes = [...node.classList].filter(name => /^[a-z][a-z0-9_-]{0,70}$/i.test(name) && !/\d{5}/.test(name));
      const record = { tag: node.localName };
      if (classes.length) record.classes = classes;
      if (node.matches(captureControls)) record.ref = ref;
      if (node.scrollLeft || node.scrollTop) record.scroll = [node.scrollLeft || 0, node.scrollTop || 0].map(Math.round);
      if (node.matches('a, button, label, h1, h2, h3, h4, [role="button"]')) record.label = label(node.textContent);
      const attrs = {};
      for (const name of ['role', 'type', 'aria-expanded', 'aria-hidden']) {
        const value = node.getAttribute(name);
        if (value && /^[a-z-]{1,26}$/.test(value)) attrs[name] = value;
      }
      for (const name of ['placeholder', 'aria-label', 'title']) {
        const value = label(node.getAttribute(name));
        if (value) attrs[name] = value;
      }
      for (const name of node.getAttributeNames()) if (/^data-v-[a-f0-9]{6,12}$/.test(name)) attrs[name] = '';
      if (node.hidden) attrs.hidden = '';
      if (node.localName === 'a') {
        try {
          const target = new URL(node.href, location.href);
          if (target.origin === location.origin) record.target = routePath(target.pathname);
        } catch { /* 非导航链接只保留结构。 */ }
      }
      if (Object.keys(attrs).length) record.attrs = attrs;
      if (depth < 2 || classes.some(name => layoutTokens.test(name)) || node.localName === 'input') {
        const style = getComputedStyle(node);
        record.layout = Object.fromEntries(properties.map(name => [name, style.getPropertyValue(name)])
          .filter(([name, value]) => name !== 'background-image' || /^linear-gradient\([\w\s%.,#()+-]+\)$/.test(value)));
        const bounds = node.getBoundingClientRect();
        record.box = [bounds.x, bounds.y, bounds.width, bounds.height].map(Math.round);
      }
      const text = record.label;
      const children = [...node.childNodes].map((child, index) => nodeRecord(child, depth + 1, `${ref}.${index}`)).filter(Boolean);
      if (text && children.length === 1 && children[0].text) children[0].text = text;
      if (children.length) record.children = children;
      return record;
    }

    const path = routePath(patterns.at(-1) || location.pathname);
    const page = /^(home|academic|college|garden|notices|services|tasks)$/.test(view || '') ? view : '';
    const viewport = [innerWidth, innerHeight];
    const browser = navigator.userAgent.match(/Version\/[\d.]+(?=.*Safari)/)?.[0] || undefined;
    const roots = captureRoots(app).map((root, index) => nodeRecord(root, 0, String(index))).filter(Boolean);
    const scroll = [window.scrollX || 0, window.scrollY || 0].map(Math.round);
    const queryKeys = [...query.keys()].filter(key => /^(?:category|from|categoryId|id|page|size|msa-(?:view|notice|title|time|category))$/.test(key));
    return { key: JSON.stringify([path, page, category, notice, mode, viewport[0]]), path, routes: patterns.map(routePath), queryKeys, category, page, notice, mode, viewport, scroll, browser, truncated, roots };
  }

  // 旧版门户是另一个站点，只做它自己那一套，下面 MathSmart 的部分不运行。
  if (location.hostname === 'portal.math.pku.edu.cn') {
    if (enabled) installOldPortal(CSS);
    GM_registerMenuCommand(`${enabled ? '✅' : '⬜'} 启用美化（刷新生效）`, () => {
      GM_setValue(KEY_ENABLED, !enabled);
      location.reload();
    });
    return;
  }

  const store = { get: key => GM_getValue(`msa.${key}`), set: (key, value) => GM_setValue(`msa.${key}`, value) };
  const noticeApi = createSiteNoticeApi(store);
  installCaptureCommands(() => enabled);
  const isHomePage = () => /^\/schedule\/?$/.test(location.pathname);
  const syncPortal = installPortal({
    noticeApi, isHomePage, isEnabled: () => enabled, loadSeminars: fetchMathSeminars, store,
    disable: () => { GM_setValue(KEY_ENABLED, false); setEnabled(false); },
  });
  installNoticeAttachments(noticeApi, () => isHomePage() && !document.querySelector('.msa-home'));

  /* ---------- 样式注入 ---------- */
  const styleEl = document.createElement('style');
  styleEl.id = STYLE_ID;
  styleEl.textContent = CSS;

  function mount() {
    const parent = document.head || document.documentElement;
    // 保证我们的 <style> 永远在 head 最后，同优先级时覆盖站点样式
    if (styleEl.parentNode !== parent || parent.lastElementChild !== styleEl) {
      parent.appendChild(styleEl);
    }
  }

  function setEnabled(on) {
    enabled = on;
    document.documentElement.classList.toggle('msa', on);
    if (on) mount();
    else styleEl.remove();
    syncPortal();
  }

  if (document.documentElement) setEnabled(enabled);
  else document.addEventListener('DOMContentLoaded', () => setEnabled(enabled), { once: true });

  // Vite 懒加载路由时会往 head 里插新的 <link>/<style>，把我们挪回最后
  let pending = false;
  const observer = new MutationObserver(() => {
    if (!enabled || pending) return;
    pending = true;
    requestAnimationFrame(() => {
      pending = false;
      if (enabled) mount();
    });
  });
  const watchHead = () => observer.observe(document.head, { childList: true });
  if (document.head) watchHead();
  else document.addEventListener('DOMContentLoaded', watchHead, { once: true });

  /* ---------- 静音 emoji 调试日志 ---------- */
  if (quiet) {
    const win = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
    const noisy = /^\s*(?:[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}]|【)/u;
    for (const level of ['log', 'info', 'debug']) {
      const original = win.console[level];
      if (typeof original !== 'function') continue;
      win.console[level] = function (first, ...rest) {
        if (typeof first === 'string' && noisy.test(first)) return;
        return original.call(this, first, ...rest);
      };
    }
  }

  /* ---------- 油猴菜单 ---------- */
  GM_registerMenuCommand(`${enabled ? '✅' : '⬜'} 启用美化（点击切换）`, () => {
    GM_setValue(KEY_ENABLED, !enabled);
    setEnabled(!enabled);
  });
  GM_registerMenuCommand(`${quiet ? '✅' : '⬜'} 静音调试日志（刷新生效）`, () => {
    GM_setValue(KEY_QUIET, !quiet);
    location.reload();
  });
})();
