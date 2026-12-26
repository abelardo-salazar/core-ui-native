import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { CoreUIProvider } from '../theme/CoreUIProvider';
import { ColorIconPicker, type IconOption } from '../components/ColorIconPicker';

const ICONS: IconOption[] = [
  { value: 'home', label: 'Home', icon: '🏠' },
  { value: 'star', label: 'Star', icon: '⭐' },
  { value: 'heart', label: 'Heart', icon: '❤️' },
  { value: 'rocket', label: 'Rocket', icon: '🚀' },
  { value: 'gear', label: 'Gear', icon: '⚙️' },
  { value: 'bell', label: 'Bell', icon: '🔔' },
  { value: 'bookmark', label: 'Bookmark', icon: '🔖' },
  { value: 'calendar', label: 'Calendar', icon: '📅' },
];

describe('ColorIconPicker collapsible icons', () => {
  it('collapses icons beyond maxVisibleIcons while keeping the selected icon visible', () => {
    const { getByTestId, queryByTestId } = render(
      <CoreUIProvider>
        <ColorIconPicker
          testID="picker"
          icons={ICONS}
          defaultValue={{ color: 'primary', icon: 'calendar' }}
          maxVisibleIcons={4}
        />
      </CoreUIProvider>,
    );

    // Selected icon beyond maxVisibleIcons stays visible while collapsed
    expect(getByTestId('picker-icon-icon-calendar')).toBeTruthy();
    // Unselected icon beyond maxVisibleIcons is hidden
    expect(queryByTestId('picker-icon-icon-gear')).toBeNull();

    // Toggle button shows default Spanish label with hidden count and has hitSlop
    const toggle = getByTestId('picker-icons-toggle');
    expect(toggle.props.hitSlop).toEqual({ top: 6, bottom: 6, left: 6, right: 6 });

    // Expanding reveals hidden icons
    fireEvent.press(toggle);
    expect(getByTestId('picker-icon-icon-gear')).toBeTruthy();

    // Collapsing hides unselected icons again while keeping selected visible
    fireEvent.press(toggle);
    expect(queryByTestId('picker-icon-icon-gear')).toBeNull();
    expect(getByTestId('picker-icon-icon-calendar')).toBeTruthy();
  });

  it('supports custom string and formatter labels for showMore and showLess', () => {
    const { getByText } = render(
      <CoreUIProvider>
        <ColorIconPicker
          testID="picker"
          icons={ICONS}
          defaultValue={{ color: 'primary', icon: 'home' }}
          maxVisibleIcons={4}
          labels={{
            showMore: (n) => `Show ${n} more`,
            showLess: 'Show fewer',
          }}
        />
      </CoreUIProvider>,
    );

    const showMore = getByText('Show 4 more');
    fireEvent.press(showMore);
    const showLess = getByText('Show fewer');
    fireEvent.press(showLess);
    expect(getByText('Show 4 more')).toBeTruthy();
  });

  it('does not render toggle when maxVisibleIcons covers all icons', () => {
    const { queryByTestId } = render(
      <CoreUIProvider>
        <ColorIconPicker
          testID="picker"
          icons={ICONS}
          defaultValue={{ color: 'primary', icon: 'home' }}
          maxVisibleIcons={8}
        />
      </CoreUIProvider>,
    );

    expect(queryByTestId('picker-icons-toggle')).toBeNull();
  });
});
