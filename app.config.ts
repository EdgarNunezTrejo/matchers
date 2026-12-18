import { ConfigContext, ExpoConfig } from 'expo/config';
import withGoogleSigninModularHeaders from './plugins/withGoogleSigninModularHeaders';
import withPodsDeploymentTarget from './plugins/withPodsDeploymentTarget';

export default ({ config }: ConfigContext): ExpoConfig => {
  const baseConfig: ExpoConfig = {
    ...config,
    name: 'Matchers',
    slug: 'matchters',
    extra: {
      apiUrl: process.env.EXPO_PUBLIC_API_URL,
      apiUrlAndroid: process.env.EXPO_PUBLIC_API_URL_ANDROID,
      env: process.env.EXPO_PUBLIC_ENV,
      iosGoogleReverseClientId: process.env.EXPO_IOS_GOOGLE_REVERSE_CLIENT_ID,
      webClientId: process.env.EXPO_WEB_CLIENT_ID,
    },
    plugins: [
      ...(config.plugins ?? []),
      "expo-secure-store",
      "expo-font",
      [
        "@react-native-google-signin/google-signin",
        {
          iosUrlScheme: process.env.EXPO_IOS_GOOGLE_REVERSE_CLIENT_ID ?? "com.googleusercontent.apps.584293480641-u9fdv2tve8tqjrqk5ni9glb3rns36ri5"
        }
      ],
      "expo-apple-authentication",
    ],
    ios: {
      ...config.ios,
      entitlements: {
        "com.apple.developer.applesignin": ["Default"]
      }
    }
  };

  return withPodsDeploymentTarget(withGoogleSigninModularHeaders(baseConfig));
};