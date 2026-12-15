  <i18n>
    {
      "eng": {
        "bodyText1": "'Lorem ipsum dolor sit amet, consectetur'",
        "bodyText2": "'Lorem ipsum dolor sit amet, consectetur'"
      }
    }
  </i18n>

<template>
  <wiz-block class="block m-full-width" :bgcolor="$theme.contentBgColor">
    <wiz-placeholder align="center" style="min-height: auto" :breakColumns="false">
      <wiz-column :width="50" style="vertical-align: middle;">
        <wiz-text :text="$t('bodyText1')" align="left"></wiz-text>
        <wiz-image :src="$theme.img1.src" :height="200"></wiz-image>

      </wiz-column>
      <wiz-column :width="50" style="vertical-align: middle;">
        <wiz-text :text="$t('bodyText2')" align="left"></wiz-text>
        <wiz-image :src="$theme.img2.src" :height="200"></wiz-image>

      </wiz-column>
    </wiz-placeholder>
  </wiz-block>
</template>

<script>
export default {
  name: 'body1-block',
}
</script>
