  <i18n>
    {
      "eng": {
        "headerText": "This is Header One test"
      }
    }
  </i18n>

<template>
  <wiz-block class="block header1-block m-p-lr-24" :bgcolor="$theme.mainBgColor" style="width: 700px; min-width: 700px; padding:15px">
    <wiz-placeholder align="center" style="min-height: auto" :breakColumns="false">
      <wiz-column :widh="70" style="vertical-align: middle;">
        <wiz-text :text="$t('headerText')" align="left"></wiz-text>
      </wiz-column>
      <wiz-column :width="30">
        <wiz-image :src="$theme.hlogo.src" :width="50"></wiz-image>
      </wiz-column>
    </wiz-placeholder>
  </wiz-block>
</template>

<script>
  export default {
    name: 'header1-block',
  }
</script>
