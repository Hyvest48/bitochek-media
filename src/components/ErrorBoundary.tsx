import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Error intentionally swallowed from user-facing stack traces to prevent info leaks
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#090807] px-6 text-center text-[#F5F3EF]">
          <h1 className="font-display text-2xl font-bold text-[#F5A623]">Биточек Медиа</h1>
          <p className="mt-3 max-w-md text-sm text-[#9E968D]">
            Произошла непредвиденная ошибка отображения. Попробуйте обновить страницу или напишите
            напрямую в Telegram.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="rounded-xl bg-[#F5A623] px-5 py-2.5 text-xs font-semibold text-[#090807]"
            >
              Обновить страницу
            </button>
            <a
              href="https://t.me/manaxer2"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-[#2B241E] bg-[#13110F] px-5 py-2.5 text-xs font-medium text-[#F5F3EF]"
            >
              Реклама: @manaxer2
            </a>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
