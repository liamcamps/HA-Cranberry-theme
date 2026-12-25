/* Design tokens: palette x mode x card look. Names mirror Bubble Card's own variables. */
window.HATheme = function (look, mode) {
  var light = {
    '--bg': '#E3DDCF', '--card': '#F5F1E8', '--sub': '#E3DDCF', '--tx': '#28100C', '--mut': '#4F595C',
    '--acc': '#591E21', '--acctx': '#F5F1E8', '--fill': '#D9C4BD', '--olive': '#51471B', '--olivetx': '#F5F1E8',
    '--quail': '#7D8689', '--quailtx': '#1A0A07', '--line': '#C9C1B0', '--scrim': 'rgba(40,16,12,.38)'
  };
  var dark = {
    '--bg': '#28100C', '--card': '#3D201B', '--sub': '#55342D', '--tx': '#E3DDCF', '--mut': '#B9BBB5',
    '--acc': '#8A3237', '--acctx': '#F5F1E8', '--fill': '#7A2C31', '--olive': '#6A5E27', '--olivetx': '#F5F1E8',
    '--quail': '#7D8689', '--quailtx': '#1A0A07', '--line': '#55342D', '--scrim': 'rgba(10,3,2,.6)'
  };
  var d = mode === 'dark';
  var looks = {
    soft: { '--r': '18px', '--ri': '13px', '--rs': '12px', '--gap': '12px',
      '--sh': d ? '0 10px 24px rgba(0,0,0,.38), 0 2px 6px rgba(0,0,0,.25)' : '0 10px 24px rgba(40,16,12,.13), 0 2px 5px rgba(40,16,12,.07)' },
    pill: { '--r': '28px', '--ri': '50%', '--rs': '18px', '--gap': '10px',
      '--sh': d ? '0 2px 8px rgba(0,0,0,.32)' : '0 2px 8px rgba(40,16,12,.12)' },
    crisp: { '--r': '12px', '--ri': '9px', '--rs': '8px', '--gap': '8px',
      '--sh': d ? '0 1px 2px rgba(0,0,0,.6)' : '0 1px 2px rgba(40,16,12,.28)' }
  };
  return Object.assign({}, d ? dark : light, looks[look] || looks.soft);
};
