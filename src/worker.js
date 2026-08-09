import { pipeline, env } from '@xenova/transformers';

// Skip local check, we only want to fetch from huggingface
env.allowLocalModels = false;
env.useBrowserCache = true;

class PipelineSingleton {
  static task = 'text-generation';
  static model = 'Xenova/Qwen1.5-0.5B-Chat';
  static instance = null;

  static async getInstance(progress_callback = null) {
    if (this.instance === null) {
      this.instance = pipeline(this.task, this.model, { progress_callback });
    }
    return this.instance;
  }
}

// Preload the pipeline immediately so the UI can show ready state
PipelineSingleton.getInstance(x => {
  self.postMessage(x);
});

self.addEventListener('message', async (event) => {
  const { messages } = event.data;
  
  if (!messages) return; // Ignore any init messages without text

  // Retrieve the generation pipeline (already loading/loaded)
  let generator = await PipelineSingleton.getInstance();

  // Apply chat template
  const prompt = generator.tokenizer.apply_chat_template(messages, { tokenize: false, add_generation_prompt: true });

  try {
    const output = await generator(prompt, {
      max_new_tokens: 256,
      temperature: 0.7,
      do_sample: true,
      return_full_text: false,
      callback_function: x => {
        self.postMessage({
          status: 'update',
          output: generator.tokenizer.decode(x[0].output_token_ids, { skip_special_tokens: false })
        });
      }
    });

    // Send final completion message
    self.postMessage({
      status: 'complete',
      output: output[0].generated_text
    });
  } catch (err) {
    self.postMessage({ status: 'error', error: err.message });
  }
});
