  <i18n>
    {
      "eng": {
        "footerAdress": "adress: xxxxxxx",
        "footerContact": "contact: xxxxxxx",
        "footerLinks": "links: xxxxxxx"
      }
    }
  </i18n>

<template>
  <wiz-block class="block m-full-width" :bgcolor="$theme.mainBgColor">
    <wiz-placeholder align="center" style="min-height: auto" :breakColumns="false">
      <wiz-column :widh="30" style="vertical-align: middle;">
        <wiz-divider :divider-color="'black'"></wiz-divider>
        <wiz-text :text="$t('footerAdress')" align="left"></wiz-text>
      </wiz-column>
      <wiz-column :width="30" style="vertical-align: middle;">
        <wiz-divider :divider-color="'black'"></wiz-divider>
        <wiz-text :text="$t('footerContact')" align="left"></wiz-text>
      </wiz-column>
      <wiz-column :width="30" style="vertical-align: middle;">
        <wiz-divider :divider-color="'black'"></wiz-divider>
        <wiz-text :text="$t('footerLinks')" align="left"></wiz-text>
      </wiz-column>
      <wiz-column :width="10" style="vertical-align: middle;">
        <wiz-image :src="$theme.flogo.src" :width="30"></wiz-image>
      </wiz-column>
    </wiz-placeholder>
  </wiz-block>
</template>

<script>
export default {
  name: 'footer-block',
}
</script>
