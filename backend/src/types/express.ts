
declare global {
  namespace Express {
    interface Request {
      user?: any;
    }
  }
}

export{}


//node ignores .d.ts file because there is no js code
//ts-node = the tool that lets you run TypeScript files (.ts) directly with node command, without compiling them to JavaScript first.