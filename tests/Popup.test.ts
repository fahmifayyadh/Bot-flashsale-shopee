import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import Popup from '../src/popup/Popup.vue';

describe('Popup.vue', () => {
  it('renders correctly', () => {
    const wrapper = mount(Popup);
    expect(wrapper.text()).toContain('Hello from Vue Extension');
  });

  it('increments count when button is clicked', async () => {
    const wrapper = mount(Popup);
    const button = wrapper.find('button');

    expect(button.text()).toContain('Count is: 0');

    await button.trigger('click');

    expect(button.text()).toContain('Count is: 1');
  });
});
