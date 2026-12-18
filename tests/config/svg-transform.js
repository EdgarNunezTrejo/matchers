const path = require('path');

// Turns every imported .svg into a plain <View testID="<file-name>" /> so components
// that render icons can mount in Jest, and tests can still find an icon if needed.
module.exports = {
  process(_source, filename) {
    const testID = JSON.stringify(path.basename(filename, '.svg'));
    return {
      code: `
        const React = require('react');
        const { View } = require('react-native');
        const SvgMock = () => React.createElement(View, { testID: ${testID} });
        module.exports = { __esModule: true, default: SvgMock };
      `,
    };
  },
};
