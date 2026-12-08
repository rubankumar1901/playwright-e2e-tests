import { defineConfig, devices } from '@playwright/test';
import {baseConfig} from '../playwright.config.ts';
import {EnvConfig} from '../tests/helpers/config-fixtures.ts';
import path from 'path';

console.log(`>> Running the test from TEST Environment Config file...`);
export default defineConfig<EnvConfig>({
    ...baseConfig, //loads all the existing configurations from the base config file

    testDir: path.resolve(process.cwd(), "./tests"),
    use:{
        envName: "test",
        appURL: "https://katalon-demo-cura.herokuapp.com/",
        dbConfig: {
            server: "",
            database: "",
            connectionStr: ""
        },

    }
});
