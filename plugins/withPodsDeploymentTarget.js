const { withPodfile } = require('@expo/config-plugins');

// Some pods (GoogleSignIn, GTMAppAuth, PromisesObjC, RNSVG, ...) declare old
// IPHONEOS_DEPLOYMENT_TARGET values that newer Xcode versions reject.
// expo-build-properties only sets the app/platform target, so force every pod
// target up to the minimum here.
const MARKER = '# @matchters/pods-deployment-target';

const withPodsDeploymentTarget = (config, minTarget = '15.0') => {
  return withPodfile(config, (config) => {
    const { contents } = config.modResults;

    if (contents.includes(MARKER)) {
      return config;
    }

    const snippet = [
      `    ${MARKER}`,
      '    installer.pods_project.targets.each do |target|',
      '      target.build_configurations.each do |build_config|',
      "        current = build_config.build_settings['IPHONEOS_DEPLOYMENT_TARGET']",
      `        if current.nil? || Gem::Version.new(current) < Gem::Version.new('${minTarget}')`,
      `          build_config.build_settings['IPHONEOS_DEPLOYMENT_TARGET'] = '${minTarget}'`,
      '        end',
      '      end',
      '    end',
    ].join('\n');

    // Run after react_native_post_install so nothing overrides our value.
    const rnPostInstall = /(react_native_post_install\([\s\S]*?\n\s*\))/;
    if (rnPostInstall.test(contents)) {
      config.modResults.contents = contents.replace(rnPostInstall, `$1\n${snippet}`);
      return config;
    }

    const anchor = 'post_install do |installer|';
    if (!contents.includes(anchor)) {
      throw new Error('withPodsDeploymentTarget: could not find post_install block in Podfile');
    }
    config.modResults.contents = contents.replace(anchor, `${anchor}\n${snippet}`);
    return config;
  });
};

module.exports = withPodsDeploymentTarget;
