uniform float time;

vec4 frag(vec2 pos, vec2 uv, vec4 color, sampler2D tex) {
    vec4 pixel = def_frag();
    float lines = sin(uv.y * 200.0 + time * 10.0) * 0.5 + 0.5;
    pixel.rbg += lines * 0.4;
    return pixel;
}
    
