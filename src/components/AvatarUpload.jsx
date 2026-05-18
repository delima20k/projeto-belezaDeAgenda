import React from 'react';
import { FiCamera } from 'react-icons/fi';
import { ImageUploadPolicy } from '../services/ImageUploadPolicy.mjs';

class AvatarUpload extends React.Component {
  state = {
    errorMessage: '',
    previewUrl: ''
  };

  #inputRef = React.createRef();
  #policy = new ImageUploadPolicy();

  componentWillUnmount() {
    this.#revokePreview();
  }

  render() {
    return (
      <div className="grid justify-items-start gap-2">
        <button
          type="button"
          onClick={() => this.#inputRef.current?.click()}
          className="group relative h-20 w-20 overflow-hidden rounded-full border border-white/80 bg-gradient-to-br from-glam-rose to-glam-lilac shadow-glam outline-none transition hover:scale-[1.03] focus-visible:ring-4 focus-visible:ring-glam-lilac/40"
          aria-label="Enviar foto da cabeleireira"
          aria-describedby="avatar-upload-feedback"
        >
          {this.state.previewUrl ? (
            <img src={this.state.previewUrl} alt="Avatar da cabeleireira" className="h-full w-full object-cover" />
          ) : (
            <span className="grid h-full w-full place-items-center text-xl font-black text-white">AG</span>
          )}
          <span className="absolute inset-x-0 bottom-0 grid h-8 place-items-center bg-glam-black/35 text-white opacity-95 backdrop-blur-md">
            <FiCamera />
          </span>
        </button>
        <input
          ref={this.#inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          className="hidden"
          onChange={(event) => this.#handleChange(event)}
        />
        <p id="avatar-upload-feedback" className={`text-xs font-semibold ${this.state.errorMessage ? 'text-glam-rose' : 'text-glam-black/48'}`}>
          {this.state.errorMessage || 'PNG, JPG ou WEBP ate 2 MB'}
        </p>
      </div>
    );
  }

  #handleChange(event) {
    const file = event.target.files?.[0];
    event.target.value = '';

    const result = this.#policy.validate(file);
    if (!result.isValid) {
      this.setState({ errorMessage: result.message });
      return;
    }

    this.#revokePreview();
    this.setState({ errorMessage: '', previewUrl: URL.createObjectURL(file) });
    this.props.onUploaded?.();
  }

  #revokePreview() {
    if (this.state.previewUrl) {
      URL.revokeObjectURL(this.state.previewUrl);
    }
  }
}

export default AvatarUpload;
