import React from 'react';
import { render, screen } from '@testing-library/react';

import { IntlProvider } from 'react-intl';
import ModalDialog from '../ModalDialog';

describe('ModalDialog', () => {
  it('renders a dialog with aria-label and content', () => {
    const onClose = jest.fn();
    render(
      <IntlProvider locale="en" messages={{}}>
        <ModalDialog
          title="My dialog"
          isOpen
          onClose={onClose}
          size="md"
          variant="default"
          hasCloseButton
          isOverflowVisible={false}
        >
          <ModalDialog.Header>
            <ModalDialog.Title>The title</ModalDialog.Title>
          </ModalDialog.Header>

          <ModalDialog.Body>
            <p>The content</p>
          </ModalDialog.Body>

          <ModalDialog.Footer>
            <ModalDialog.CloseButton>Cancel</ModalDialog.CloseButton>
          </ModalDialog.Footer>
        </ModalDialog>
      </IntlProvider>,
    );

    const dialogNode = screen.getByRole('dialog');

    expect(dialogNode).toBeInTheDocument();
    expect(dialogNode).toHaveAttribute('aria-label', 'My dialog');
    expect(screen.getByText('The content')).toBeInTheDocument();
  });

  it('renders a dialog with aria-labelledby when ariaLabelledby is provided', () => {
    const onClose = jest.fn();
    render(
      <IntlProvider locale="en" messages={{}}>
        <ModalDialog
          title="My dialog"
          ariaLabelledby="my-modal-title"
          isOpen
          onClose={onClose}
          size="md"
          variant="default"
          hasCloseButton
          isOverflowVisible={false}
        >
          <ModalDialog.Header>
            <ModalDialog.Title id="my-modal-title">The title</ModalDialog.Title>
          </ModalDialog.Header>

          <ModalDialog.Body>
            <p>The content</p>
          </ModalDialog.Body>
        </ModalDialog>
      </IntlProvider>,
    );

    const dialogNode = screen.getByRole('dialog');
    expect(dialogNode).toBeInTheDocument();
    expect(dialogNode).toHaveAttribute('aria-labelledby', 'my-modal-title');
    expect(dialogNode).not.toHaveAttribute('aria-label');
  });

  it('is hidden by default', () => {
    const onClose = jest.fn();
    render(
      <IntlProvider locale="en" messages={{}}>
        <ModalDialog
          title="My dialog"
          onClose={onClose}
          isOverflowVisible={false}
        >
          <ModalDialog.Header><ModalDialog.Title>The title</ModalDialog.Title></ModalDialog.Header>
          <ModalDialog.Body><p>The hidden content</p></ModalDialog.Body>
          <ModalDialog.Footer><ModalDialog.CloseButton>Cancel</ModalDialog.CloseButton></ModalDialog.Footer>
        </ModalDialog>
      </IntlProvider>,
    );

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});

describe('ModalDialog with Hero', () => {
  it('renders a dialog with aria-label and hero with img', () => {
    const onClose = jest.fn();
    render(
      <IntlProvider locale="en" messages={{}}>
        <ModalDialog
          title="My dialog"
          isOpen
          onClose={onClose}
          size="md"
          variant="default"
          hasCloseButton
          isOverflowVisible={false}
        >
          <ModalDialog.Hero>
            <ModalDialog.Hero.Background backgroundSrc="imageurl" />
            <ModalDialog.Hero.Content data-testid="modal-hero-content">
              <ModalDialog.Title>The title</ModalDialog.Title>
            </ModalDialog.Hero.Content>
          </ModalDialog.Hero>

          <ModalDialog.Body>
            <p>The content</p>
          </ModalDialog.Body>

          <ModalDialog.Footer>
            <ModalDialog.CloseButton>Cancel</ModalDialog.CloseButton>
          </ModalDialog.Footer>
        </ModalDialog>
      </IntlProvider>,
    );
    const dialogNode = screen.getByRole('dialog');

    expect(dialogNode).toBeInTheDocument();
    expect(dialogNode).toHaveAttribute('aria-label', 'My dialog');

    const heroContentNode = screen.getByTestId('modal-hero-content');
    expect(heroContentNode.previousSibling).toHaveStyle('backgroundImage: url(imageurl)');
  });
});
