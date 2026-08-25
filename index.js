/**
 * Modlens - DeepSeek Harness 视觉桥接与 OCR 解析插件
 */

module.exports = {
  name: 'modlens',
  version: '1.0.0',
  activate(context) {
    console.log('[Modlens Vision Bridge] 视觉解析引擎已激活');
  },
  deactivate() {
    console.log('[Modlens Vision Bridge] 已卸载');
  }
};
