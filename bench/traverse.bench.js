import { test } from "vitest";

const
   X3D      = require ("x_ite-node"),
   Traverse = require ("../dist/traverse"),
   path     = require ("path"),
   url      = require ("url");

const { browser } = X3D .createBrowser ();

test ("traverse", async ({ bench }) =>
{
   const scene = await browser .createX3DFromURL (new X3D .MFString (url .pathToFileURL (path .join (__dirname, "files/HAnimGimbalJointController22.x3d"))));

   await bench ("traverse", () =>
   {
      for (const object of scene .traverse ())
         ;
   })
  .run ();
});
