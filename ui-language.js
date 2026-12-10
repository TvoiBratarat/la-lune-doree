(() => {
  const translations = {
    ja: {
      admin: '管理者', file_choose: 'ファイルを選択', file_none: 'ファイルが選択されていません',
      email: 'メールアドレス', password: 'パスワード', sign_in: 'ログイン', sign_out: 'ログアウト',
      file_label: '写真またはGIFを添付'
    },
    en: {
      admin: 'Admin', file_choose: 'Choose file', file_none: 'No file selected',
      email: 'Email', password: 'Password', sign_in: 'Sign in', sign_out: 'Sign out',
      file_label: 'Attach photo or GIF'
    },
    fr: {
      admin: 'Administration', file_choose: 'Choisir un fichier', file_none: 'Aucun fichier sélectionné',
      email: 'Adresse e-mail', password: 'Mot de passe', sign_in: 'Se connecter', sign_out: 'Se déconnecter',
      file_label: 'Joindre une photo ou un GIF'
    }
  };

  const fileInput = document.getElementById('review-photo');
  const browseButton = document.getElementById('photo-browse');
  const fileName = document.getElementById('photo-file-name');

  function updateLanguage() {
    const lang = translations[document.documentElement.lang] ? document.documentElement.lang : 'ja';
    const words = translations[lang];

    document.querySelectorAll('[data-ui-i18n]').forEach(element => {
      const key = element.dataset.uiI18n;
      if (words[key]) element.textContent = words[key];
    });

    if (fileInput) fileInput.setAttribute('aria-label', words.file_label);
    if (fileName) fileName.textContent = fileInput?.files?.[0]?.name || words.file_none;
  }

  browseButton?.addEventListener('click', () => fileInput?.click());
  fileInput?.addEventListener('change', updateLanguage);
  document.querySelectorAll('.lang button').forEach(button => {
    button.addEventListener('click', () => setTimeout(updateLanguage, 0));
  });
  document.getElementById('review-form')?.addEventListener('reset', () => setTimeout(updateLanguage, 0));

  updateLanguage();
})();
