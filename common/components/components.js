import wizText from '@email/wiz-text';
import wizLayout from '@email/wiz-layout';
import wizImage from '@email/wiz-image';
import wizDivider from '@email/wiz-divider';
import wizButton from '@email/wiz-button';
import wizTitle from '@email/wiz-title';
import wizAgenda from '@email/wiz-agenda';
import wizLink from '@email/wiz-link';
import wizCard from '@email/wiz-card';
import wizCalendar from '@email/wiz-calendar';
import wizVideo from '@email/wiz-video';
import wizSocialFollowIcons from '@email/wiz-social-follow-icons';
import wizWrapper from '@email/wiz-wrapper';
import wizBlock from '@email/wiz-block';
import { wizPlaceholder, wizColumn } from '@email/wiz-placeholder';
import wizReferences from '@email/wiz-references';

export default function () {
  return [
    {
      name: 'wiz-text',
      component: wizText,
      ewizardConfig: {
        icon: require('@email/wiz-text/icon.png'),
        label: {
          eng: 'Text',
        },
        name: 'wiz-text',
      },
    },
    {
      name: 'wiz-image',
      component: wizImage,
      ewizardConfig: {
        icon: require('@email/wiz-image/icon.png'),
        label: {
          eng: 'Image',
        },
        name: 'wiz-image',
      },
    },
    {
      name: 'wiz-title',
      component: wizTitle,
      ewizardConfig: {
        icon: require('@email/wiz-title/icon.png'),
        label: {
          eng: 'Title',
        },
        name: 'wiz-title',
      },
    },
    {
      name: 'wiz-button',
      component: wizButton,
      ewizardConfig: {
        icon: require('@email/wiz-button/icon.png'),
        label: {
          eng: 'Button',
        },
        name: 'wiz-button',
      },
    },
    {
      name: 'wiz-video',
      component: wizVideo,
      ewizardConfig: {
        icon: require('@email/wiz-video/icon.png'),
        label: {
          eng: 'Video',
        },
        name: 'wiz-video',
      },
    },
    {
      name: 'wiz-divider',
      component: wizDivider,
      ewizardConfig: {
        icon: require('@email/wiz-divider/icon.png'),
        label: {
          eng: 'Divider',
        },
        name: 'wiz-divider',
      },
    },
    {
      name: 'wiz-calendar',
      component: wizCalendar,
      ewizardConfig: {
        icon: require('@email/wiz-calendar/icon.png'),
        label: {
          eng: 'Calendar',
        },
        name: 'wiz-calendar',
      },
    },
    {
      name: 'wiz-references',
      component: wizReferences,
      ewizardConfig: {
        icon: require('@email/wiz-references/icon.png'),
        label: {
          eng: 'References',
        },
        name: 'wiz-references',
      },
    },
    {
      name: 'wiz-layout',
      component: wizLayout,
      showInComponentsTab: false,
    },
    {
      name: 'wiz-agenda',
      component: wizAgenda,
      showInComponentsTab: false,
    },
    {
      name: 'wiz-link',
      component: wizLink,
      showInComponentsTab: false,
    },
    {
      name: 'wiz-card',
      component: wizCard,
      showInComponentsTab: false,
    },
    {
      name: 'wiz-social-follow-icons',
      component: wizSocialFollowIcons,
      showInComponentsTab: false,
    },
    {
      name: 'wiz-wrapper',
      component: wizWrapper,
      showInComponentsTab: false,
    },
    {
      name: 'wiz-block',
      component: wizBlock,
      showInComponentsTab: false,
    },
    {
      name: 'wiz-placeholder',
      component: wizPlaceholder,
      showInComponentsTab: false,
    },
    {
      name: 'wiz-column',
      component: wizColumn,
      showInComponentsTab: false,
    },
  ];
};