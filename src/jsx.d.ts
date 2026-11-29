/**
 * JSX type definitions for @thorbeck/embla
 * 
 * NOTE: These types are maintained in the @thorbeck/embla package and copied here.
 * When @thorbeck/embla is installed as an external package (not in a monorepo),
 * these types will be automatically available via @thorbeck/embla's dist/jsx.d.ts.
 * 
 * In a monorepo setup, this file is needed because TypeScript resolves
 * to @thorbeck/embla source files where the triple-slash reference may not work correctly.
 */

import { h, Fragment } from '@thorbeck/embla';

declare global {
  namespace JSX {
    // All standard HTML elements
    interface IntrinsicElements {
      [elemName: string]: any;
      
      // Common HTML elements with better typing
      div: HTMLAttributes;
      span: HTMLAttributes;
      p: HTMLAttributes;
      a: AnchorHTMLAttributes;
      button: ButtonHTMLAttributes;
      input: InputHTMLAttributes;
      label: HTMLAttributes;
      form: FormHTMLAttributes;
      h1: HTMLAttributes;
      h2: HTMLAttributes;
      h3: HTMLAttributes;
      h4: HTMLAttributes;
      h5: HTMLAttributes;
      h6: HTMLAttributes;
      img: ImgHTMLAttributes;
      ul: HTMLAttributes;
      ol: HTMLAttributes;
      li: HTMLAttributes;
      section: HTMLAttributes;
      article: HTMLAttributes;
      nav: HTMLAttributes;
      header: HTMLAttributes;
      footer: HTMLAttributes;
      main: HTMLAttributes;
      aside: HTMLAttributes;
      style: HTMLAttributes;
      slot: HTMLAttributes;
    }

    interface ElementChildrenAttribute {
      children: {};
    }

    // Base HTML attributes
    interface HTMLAttributes {
      className?: string;
      class?: string;
      id?: string;
      style?: Partial<CSSStyleDeclaration> | string;
      title?: string;
      tabIndex?: number;
      role?: string;
      
      // Event handlers
      onClick?: (event: MouseEvent) => void;
      onInput?: (event: Event) => void;
      onChange?: (event: Event) => void;
      onSubmit?: (event: Event) => void;
      onFocus?: (event: FocusEvent) => void;
      onBlur?: (event: FocusEvent) => void;
      onKeyDown?: (event: KeyboardEvent) => void;
      onKeyUp?: (event: KeyboardEvent) => void;
      onMouseEnter?: (event: MouseEvent) => void;
      onMouseLeave?: (event: MouseEvent) => void;
      
      // Allow any other attributes
      [key: string]: any;
    }

    interface AnchorHTMLAttributes extends HTMLAttributes {
      href?: string;
      target?: string;
      rel?: string;
    }

    interface ButtonHTMLAttributes extends HTMLAttributes {
      type?: 'button' | 'submit' | 'reset';
      disabled?: boolean;
    }

    interface InputHTMLAttributes extends HTMLAttributes {
      type?: string;
      value?: string | number;
      placeholder?: string;
      disabled?: boolean;
      required?: boolean;
      name?: string;
    }

    interface FormHTMLAttributes extends HTMLAttributes {
      action?: string;
      method?: string;
    }

    interface ImgHTMLAttributes extends HTMLAttributes {
      src?: string;
      alt?: string;
      width?: number | string;
      height?: number | string;
      loading?: 'lazy' | 'eager';
    }
  }
}

export {};
