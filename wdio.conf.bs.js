import 'dotenv/config'

export const config = {
    user: process.env.BROWSERSTACK_USERNAME,
    key: process.env.BROWSERSTACK_ACCESS_KEY,

    hostname: 'hub.browserstack.com',
    port: 443,
    protocol: 'https',
    path: '/wd/hub',

    maxInstances: 1,

    capabilities: [{
        platformName: 'Android',
        'appium:automationName': 'UiAutomator2',
        'appium:deviceName': 'Google Pixel 8',
        'appium:platformVersion': '14.0',
        'appium:app': process.env.BROWSERSTACK_APP_URL, // bs://abc123...
        'bstack:options': {
            projectName: 'EBAC Store Android',
            buildName: 'android-ci-build',
            sessionName: 'Android Tests',
            debug: true,
            networkLogs: true
        }
    }],

    specs: ['./test/specs/**/*.js'],
    exclude: [],

    logLevel: 'info',
    bail: 0,
    waitforTimeout: 30000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,

    services: ['browserstack'],

    framework: 'mocha',
    reporters: ['spec'],

    mochaOpts: {
        ui: 'bdd',
        timeout: 120000
    }
}