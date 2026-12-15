<i18n>
{
  "eng": {
  }
}
</i18n>

<template>
  <div>
    <wiz-root align="center" style="background: #ffffff; width: 700px;">
      <DynamicBlocksLoader :blocks-themes="blocksThemes" :blocks-list="blocksList"></DynamicBlocksLoader>
    </wiz-root>
  </div>
</template>

<script>
import { DynamicBlocksLoader } from 'ewizardjs';
import { themes } from './common/blocks-library/blocks-themes.json';
import { components } from './common/blocks-library/blocks.json';

export default {
  name: 'wiz-app',
  components: {
    DynamicBlocksLoader
  },
  data() {
    return {
      blocksThemes: themes,
      blocksList: components,
    };
  }
};
</script>

<style>
@import 'common/styles/main.css';
</style>
