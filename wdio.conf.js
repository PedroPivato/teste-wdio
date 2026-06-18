import 'dotenv/config'

export const config = {
  
  hostname: 'ondemand.us-west-1.saucelabs.com',
  port: 443,
  protocol: 'https',
  path: '/wd/hub',

  user: process.env.SAUCE_USERNAME,
  key: process.env.SAUCE_ACCESS_KEY,

  maxInstances: 1,

  capabilities: [{
    platformName: 'iOS',
    'appium:deviceName': 'iPhone Simulator',
    'appium:platformVersion': 'current_major',
    'appium:automationName': 'XCUITest',
    'appium:app': 'storage:filename=LojaEBAC-sim.zip',
    'sauce:options': {
      build: 'ios-ebac-store',
      name: 'EBAC Store iOS Tests',
      deviceOrientation: 'PORTRAIT'
    }
  }],

  specs: ['./testios/specs/**/*.js'],
  exclude: [],

  logLevel: 'info',
  bail: 0,
  waitforTimeout: 30000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 3,

 
  services: ['sauce'],

  framework: 'mocha',
  reporters: ['spec'],

  mochaOpts: {
    ui: 'bdd',
    timeout: 120000  
  }
}