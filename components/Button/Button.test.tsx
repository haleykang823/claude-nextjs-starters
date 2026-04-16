import { render, screen } from '@testing-library/react';
import Button from './Button';

describe('Button', () => {
  it('렌더링되어야 함', () => {
    render(<Button>클릭</Button>);
    const button = screen.getByRole('button', { name: /클릭/i });
    expect(button).toBeInTheDocument();
  });

  it('onClick 핸들러가 호출되어야 함', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>클릭</Button>);
    const button = screen.getByRole('button', { name: /클릭/i });
    button.click();
    expect(handleClick).toHaveBeenCalled();
  });

  it('className을 적용해야 함', () => {
    const { container } = render(
      <Button className="custom-class">클릭</Button>
    );
    const button = container.querySelector('button');
    expect(button).toHaveClass('custom-class');
  });
});
