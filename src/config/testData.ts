export const testUsers = {
  standardUser: {
    username: 'standard_user',
    password: 'secret_sauce',
  },
  lockedOutUser: {
    username: 'locked_out_user',
    password: 'secret_sauce',
  },
  problemUser: {
    username: 'problem_user',
    password: 'secret_sauce',
  },
  performanceGlitchUser: {
    username: 'performance_glitch_user',
    password: 'secret_sauce',
  },
  invalidUser: {
    username: 'invalid_user',
    password: 'invalid_password',
  },
};

export const urls = {
  baseUrl: 'https://www.saucedemo.com/',
  inventoryUrl: 'https://www.saucedemo.com/inventory.html',
};

export const errorMessages = {
  lockedOutUser: 'Epic sadface: Sorry, this user has been locked out.',
  invalidCredentials: 'Epic sadface: Username and password do not match any user in this service',
  usernameRequired: 'Epic sadface: Username is required',
  passwordRequired: 'Epic sadface: Password is required',
};
