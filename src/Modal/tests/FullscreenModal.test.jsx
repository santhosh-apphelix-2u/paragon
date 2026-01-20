import React from 'react';
import { render, screen } from '@testing-library/react';

import { IntlProvider } from 'react-intl';
import FullscreenModal from '../FullscreenModal';

describe('FullscreenModal', () => {
  it('wires titleId into aria-labelledby and sets the title element id', () => {
    const onClose = jest.fn();
    render(
      <IntlProvider locale="en" messages={{}}>
        <FullscreenModal
          title="Configure discussions"
          titleId="configure-discussions-title"
          isOpen
          onClose={onClose}
          isOverflowVisible={false}
        >
          <p>Modal content</p>
        </FullscreenModal>
      </IntlProvider>,
    );

    const dialogNode = screen.getByRole('dialog');
    expect(dialogNode).toHaveAttribute('aria-labelledby', 'configure-discussions-title');
    expect(dialogNode).not.toHaveAttribute('aria-label');

    const titleNode = document.getElementById('configure-discussions-title');
    expect(titleNode).toBeTruthy();
    expect(titleNode).toHaveTextContent('Configure discussions');
  });
});