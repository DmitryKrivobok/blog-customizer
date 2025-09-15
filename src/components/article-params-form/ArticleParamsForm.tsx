import cn from 'clsx';
import { FormEvent, useState, useRef, useEffect } from 'react';
import { Button } from 'src/ui/button';
import { ArrowButton } from 'src/ui/arrow-button';
import { Select } from 'src/ui/select';
import {
  ArticleStateType,
  backgroundColors,
  contentWidthArr,
  defaultArticleState,
  fontColors,
  fontFamilyOptions,
  fontSizeOptions,
  OptionType,
} from 'src/constants/articleProps';
import { RadioGroup } from 'src/ui/radio-group';
import { Separator } from 'src/ui/separator';

import styles from './ArticleParamsForm.module.scss';

export type ArticleParamsFormProps = {
  setArticleTypes: (articleTypes: ArticleStateType) => void;
};

export const ArticleParamsForm = ({ setArticleTypes }: ArticleParamsFormProps) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formArticleParams, setFormArticleParams] =
    useState(defaultArticleState);

 
  const buttonRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLElement>(null);

  const handleChange = (
    key: keyof typeof defaultArticleState,
    value: OptionType
  ) => {
    setFormArticleParams((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    setArticleTypes(formArticleParams);
    setMenuOpen(false);
  };

  const handleReset = () => {
    setFormArticleParams(defaultArticleState);
    setArticleTypes(defaultArticleState);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        menuOpen &&
        buttonRef.current &&
        containerRef.current &&
        !buttonRef.current.contains(event.target as Node) &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [menuOpen]);

  return (
    <>
      <ArrowButton
        ref={buttonRef}
        isOpen={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      />
      
      
      <aside
        ref={containerRef}
        className={cn(styles.container, {
          [styles.container_open]: menuOpen,
        })}
      >
        <form className={styles.form} onSubmit={handleSubmit} onReset={handleReset}>
          <div className={styles.topContainer}>
            <Select
              selected={formArticleParams.fontFamilyOption}
              onChange={(val) => handleChange('fontFamilyOption', val)}
              options={fontFamilyOptions}
              title="Шрифт"
            />

            <RadioGroup
              name={formArticleParams.fontSizeOption.title}
              selected={formArticleParams.fontSizeOption}
              onChange={(val) => handleChange('fontSizeOption', val)}
              options={fontSizeOptions}
              title="Размер шрифта"
            />

            <Select
              selected={formArticleParams.fontColor}
              onChange={(val) => handleChange('fontColor', val)}
              options={fontColors}
              title="Цвет шрифта"
            />

            <Separator />

            <Select
              selected={formArticleParams.backgroundColor}
              onChange={(val) => handleChange('backgroundColor', val)}
              options={backgroundColors}
              title="Цвет фона"
            />

            <Select
              selected={formArticleParams.contentWidth}
              onChange={(val) => handleChange('contentWidth', val)}
              options={contentWidthArr}
              title="Ширина контента"
            />
          </div>

          <div className={styles.bottomContainer}>
            <Button title="Сбросить" htmlType="reset" type="clear" />
            <Button title="Применить" htmlType="submit" type="apply" />
          </div>
        </form>
      </aside>
    </>
  );
};