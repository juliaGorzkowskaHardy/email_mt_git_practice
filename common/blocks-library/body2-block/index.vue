  <i18n>
    {
      "eng": {
        "bodyText": "This is body content displayed only for Japan"
      }
    }
  </i18n>

<template>
  <wiz-block class="block m-full-width" :bgcolor="$theme.contentBgColor">
    <wiz-placeholder align="center" style="min-height: auto" :breakColumns="false">
      <wiz-column :width="50" style="vertical-align: middle;">
        <wiz-text :text="$t('bodyText')" align="left"></wiz-text>
      </wiz-column>
      <wiz-column :width="50" style="vertical-align: middle;">
        <wiz-text :text="$t('bodyText2')" align="left"></wiz-text>
        <wiz-image :src="$theme.img2.src" :height="200" :style="{border: '20px solid black'}"></wiz-image>

      </wiz-column>
    </wiz-placeholder>
  </wiz-block>
</template>

<script>
  export default {
    name: 'body2-block',
  }
</script>
