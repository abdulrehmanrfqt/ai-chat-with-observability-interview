import React from 'react';

interface IconProps {
  name: 'chat' | 'dashboard' | 'send' | 'user' | 'loading' | 'refresh' | 'thumb-up' | 'thumb-down' | 'thumb-up-filled' | 'thumb-down-filled';
  className?: string;
}

export const Icon: React.FC<IconProps> = ({ name, className = 'w-5 h-5' }) => {
  const icons: { [key in IconProps['name']]: React.ReactElement } = {
    chat: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.455.09-.934.09-1.425v-2.475A9.75 9.75 0 0112 15c4.556 0 8.25-3.694 8.25-8.25S16.556 3.75 12 3.75c-4.556 0-8.25 3.694-8.25 8.25v3.438c0 .939-.46 1.82-1.226 2.375a5.988 5.988 0 01-2.166.524c.098-1.554.755-3.036 2.148-4.217A9.956 9.956 0 012.25 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
      </svg>
    ),
    dashboard: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h12A2.25 2.25 0 0020.25 14.25V3M3.75 21h16.5M16.5 3.75h.008v.008H16.5V3.75zM12 3.75h.008v.008H12V3.75zM7.5 3.75h.008v.008H7.5V3.75z" />
      </svg>
    ),
    send: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
        <path d="M3.105 2.289a.75.75 0 00-.826.95l1.414 4.949a.75.75 0 00.95.826L11.25 9.25v1.5l-7.407 1.058a.75.75 0 00-.95.826l1.414 4.949a.75.75 0 00.95.826L16.25 12l-13.145-9.711z" />
      </svg>
    ),
    user: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
        </svg>
    ),
    'thumb-up': (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6.633 10.5c.806 0 1.533-.446 2.031-1.08a9.041 9.041 0 012.861-2.4c.723-.384 1.35-.956 1.653-1.715a4.498 4.498 0 00.322-1.672V3a.75.75 0 01.75-.75A2.25 2.25 0 0116.5 4.5c0 1.152-.26 2.243-.723 3.218-.266.558.107 1.282.725 1.282h3.126c1.026 0 1.945.694 2.054 1.715.045.422.068.85.068 1.285a11.95 11.95 0 01-2.649 7.521c-.388.482-.987.729-1.605.729H13.48c-.483 0-.964-.078-1.423-.23l-3.114-1.04a4.501 4.501 0 00-1.423-.23H5.904M6.633 10.5l-1.07-1.07a.45.45 0 00-.636 0l-1.07 1.07M6.633 10.5v9.75a.75.75 0 00.75.75h3.375a.75.75 0 00.75-.75V10.5" />
        </svg>
    ),
    'thumb-up-filled': (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
            <path d="M7.493 18.75c-.425 0-.82-.236-.975-.632A7.48 7.48 0 016 15.375c0-1.76-1.12-3.32-2.672-3.803A.75.75 0 003 12.15V12c0-1.02.404-1.984 1.125-2.688a3.741 3.741 0 012.625-1.062c.961 0 1.86.342 2.56.938.64.54 1.255 1.178 1.94 1.89.426.434.955.789 1.54 1.057a.74.74 0 00.41-.064c.2-.08.386-.21.53-.368l2.122-2.122a.75.75 0 000-1.061 3.734 3.734 0 01-1.06-2.652V6a.75.75 0 01.75-.75c.683 0 1.32.285 1.765.735 1.042 1.04 1.735 2.51 1.735 4.015 0 .23-.007.458-.02.684.06.322.214.622.428.878 1.083 1.272 1.834 2.65 2.138 4.142.12.59.187 1.2.187 1.816 0 2.924-2.04 5.449-4.833 6.109l-1.42.353c-.343.085-.693.13-1.049.13H7.493z" />
        </svg>
    ),
    'thumb-down': (
         <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M7.865 15.75c.806 0 1.533.446 2.031 1.08a9.041 9.041 0 002.861 2.4c.723.384 1.35.956 1.653 1.715a4.498 4.498 0 01.322 1.672V21a.75.75 0 00.75.75c.884 0 1.636-.532 2.031-1.282.266-.558.107-1.282-.725-1.282h-3.126c-1.026 0-1.945-.694-2.054-1.715a11.95 11.95 0 00-.068-1.285c0-2.643.9-5.1 2.348-7.014.426-.58.37-1.423-.11-1.897-1.332-1.182-1.332-3.156 0-4.338a.39.39 0 01.566 0l1.07 1.07M7.865 15.75v-9.75a.75.75 0 01.75-.75h3.375a.75.75 0 01.75.75v9.75" />
        </svg>
    ),
    'thumb-down-filled': (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
            <path d="M16.507 5.25c.425 0 .82.236.975.632A7.48 7.48 0 0118 8.625c0 1.76 1.12 3.32 2.672 3.803A.75.75 0 0121 11.85V12c0 1.02-.404 1.984-1.125 2.688a3.741 3.741 0 01-2.625 1.062c-.961 0-1.86-.342-2.56-.938-.64-.54-1.255-1.178-1.94-1.89-.426-.434-.955-.789-1.54-1.057a.74.74 0 00-.41.064c-.2.08-.386-.21-.53.368l-2.122 2.122a.75.75 0 000 1.061 3.734 3.734 0 011.06 2.652V18a.75.75 0 01-.75.75c-.683 0-1.32-.285-1.765-.735-1.042-1.04-1.735-2.51-1.735-4.015 0-.23.007-.458.02-.684a2.25 2.25 0 01-.428-.878C3.122 13.978 2.37 12.599 2.068 11.1c-.12-.59-.187-1.2-.187-1.816 0-2.924 2.04-5.449-4.833-6.109l1.42-.353c.343-.085.693-.13 1.049-.13h9.007z" />
        </svg>
    ),
    loading: (
        <svg className="animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
    ),
    refresh: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0011.664 0l3.181-3.183m-3.181-3.183l-3.181-3.182a8.25 8.25 0 00-11.664 0l-3.181 3.182" />
        </svg>
    )
  };

  const iconElement = icons[name];
  if (!iconElement) return null;

  return React.cloneElement(iconElement as React.ReactElement<any>, {
    className: [iconElement.props.className, className].filter(Boolean).join(' ')
  });
};