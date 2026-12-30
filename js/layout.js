// ==================== Shared layout partials ====================
// The navbar, cart/checkout overlays, footer and contact modal are identical
// on every page. They are injected here so there is a single source of truth.
// Loaded with defer before script.js, which queries the injected elements.
(function () {
    "use strict";

    const templates = {
        header: `
<header class="sticky-top">
        <!-- HUD -->
        <div class="hud py-3">
            <div class="container d-flex justify-content-between align-items-center gap-3">
                <span>Game over <span class="hud-hl">para o desperdício!</span></span>
                <span class="d-none d-md-inline">Hi-score <i class="bi bi-coin hud-coin" aria-hidden="true"></i> <span class="hud-hl">3.522 itens reutilizados</span></span>
            </div>
        </div>
        <!-- navbar -->
        <nav class="navbar navbar-expand-lg navbar-px py-5 py-lg-4">
            <div class="container">
                <a class="navbar-brand me-0 me-lg-3" href="index.html"><img src="img/logo-black.png" alt="Bazar"></a>
                <div class="d-flex align-items-center gap-3 order-lg-last">
                    <a class="btn btn-px btn-px-blue btn-sm" href="client.html" aria-label="Entrar na conta">
                        <i class="bi bi-person-fill" aria-hidden="true"></i>
                    </a>
                    <button class="btn btn-px btn-px-yellow btn-sm position-relative" type="button">
                        <i class="bi bi-cart3" aria-hidden="true"></i><span class="d-none d-md-inline ms-2">Carrinho</span>
                        <span class="visually-hidden">, itens:</span>
                        <span class="position-absolute top-0 start-100 translate-middle px-count cart-count">0</span>
                    </button>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menu" aria-controls="menu" aria-expanded="false" aria-label="Abrir menu">
                        <i class="bi bi-list" aria-hidden="true"></i>
                    </button>
                </div>

                <!-- links navbar -->
                <div class="collapse navbar-collapse" id="menu">
                    <ul class="navbar-nav mx-auto gap-2 pt-3 pb-2 py-lg-0">
                    <li class="nav-item"><a class="nav-link d-flex align-items-center gap-2" href="index.html"><i class="bi bi-house-heart-fill" aria-hidden="true"></i>Home</a></li>
                    <li class="nav-item"><a class="nav-link d-flex align-items-center gap-2" href="catalogue.html"><i class="bi bi-shop" aria-hidden="true"></i>Catalogo</a></li>
                    <li class="nav-item"><a class="nav-link d-flex align-items-center gap-2" href="about.html"><i class="bi bi-heart" aria-hidden="true"></i>Sobre</a></li>
                    <li class="nav-item"><a class="nav-link d-flex align-items-center gap-2" href="info.html"><i class="bi bi-info-square" aria-hidden="true"></i>Info</a></li>
                    <li class="nav-item"><a class="nav-link d-flex align-items-center gap-2" href="faq.html"><i class="bi bi-question-square" aria-hidden="true"></i>FAQ</a></li>
                    <li class="nav-item"><a class="nav-link d-flex align-items-center gap-2" href="contact.html"><i class="bi bi-envelope" aria-hidden="true"></i>Contato</a></li>
                    </ul>
                </div>
            </div>
        </nav>
    </header> <!-- xx==xx== FIM do header xx==xx== -->
`,
        overlays: `
<aside class="offcanvas offcanvas-end offcanvas-px catalogue" tabindex="-1" id="cart" data-bs-scroll="true" aria-labelledby="cart-title">
        <div class="offcanvas-header justify-content-between gap-3 p-3">
            <h2 class="mb-0 d-flex align-items-center gap-2" id="cart-title"><i class="bi bi-cart3" aria-hidden="true"></i> Inventário</h2>
            <button class="btn btn-px btn-sm" type="button" data-bs-dismiss="offcanvas" aria-label="Fechar"><i class="bi bi-x-lg" aria-hidden="true"></i></button>
        </div>
        <div class="offcanvas-body p-4 d-flex flex-column">
            <p id="cart-count" class="text-mini mb-2"></p>
            
            <!-- o script.js cria aqui as linhas do carrinho -->
            <ul id="cart-list" class="list-unstyled mb-4"></ul>
            <div class="mt-auto">
                <div class="d-flex justify-content-between mb-2"><span>Subtotal</span><span id="cart-subtotal">€0,00</span></div>
                <div class="d-flex justify-content-between mb-3"><span>Entrega</span><span>A escolher</span></div>
                <div class="d-flex justify-content-between align-items-center px-row pt-3 mb-4">
                    <span class="text-mini">Total</span><span id="cart-total" class="price">€0,00</span>
                </div>
                <button id="cart-checkout" class="btn btn-px btn-px-green btn-lg w-100 d-flex align-items-center justify-content-center gap-2" type="button">
                    <i class="bi bi-flag-fill" aria-hidden="true"></i> Finalizar compra
                </button>
            </div>
        </div>
    </aside>

    <!-- ===== (DAYANE) modal do checkout ===== -->
    <div class="modal fade" id="checkout" tabindex="-1" role="dialog" aria-labelledby="checkout-title" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered modal-dialog-scrollable modal-lg">
            <form id="form-checkout" class="modal-content catalogue" novalidate>
                <div class="modal-header justify-content-between gap-3 p-3">
                    <h2 class="modal-title d-flex align-items-center gap-2" id="checkout-title"><i class="bi bi-flag-fill" aria-hidden="true"></i> Último nível: checkout</h2>
                    <button class="btn btn-px btn-sm" type="button" data-bs-dismiss="modal" aria-label="Fechar"><i class="bi bi-x-lg" aria-hidden="true"></i></button>
                </div>
                <div class="modal-body p-4">
                    <div class="row g-4">
                        <!-- dados cliente -->
                        <div class="col-12 col-md-7">
                            <div class="mb-4">
                                <label class="form-label" for="checkout-name">Nome completo</label>
                                <input class="form-control" id="checkout-name" name="nome" type="text" placeholder="Ana Silva" autocomplete="name" aria-describedby="checkout-name-error">
                                <div class="invalid-feedback" id="checkout-name-error"></div>
                                <div class="valid-feedback">Tudo certo!</div>
                            </div>
                            <div class="mb-4">
                                <label class="form-label" for="checkout-email">Email</label>
                                <input class="form-control" id="checkout-email" name="email" type="email" placeholder="o.seu@email.pt" autocomplete="email" aria-describedby="checkout-email-error">
                                <div class="invalid-feedback" id="checkout-email-error"></div>
                                <div class="valid-feedback">Tudo certo!</div>
                            </div>
                            <div class="mb-4">
                                <label class="form-label" for="checkout-phone">Telemóvel</label>
                                <input class="form-control" id="checkout-phone" name="telemovel" type="tel" placeholder="912 345 678" autocomplete="tel" aria-describedby="checkout-phone-error">
                                <div class="invalid-feedback" id="checkout-phone-error"></div>
                                <div class="valid-feedback">Tudo certo!</div>
                            </div>
                            <fieldset class="mb-2">
                                <legend class="form-label">Entrega</legend>
                                <div class="form-check mb-2">
                                    <input class="form-check-input" type="radio" name="entrega" value="maos" id="checkout-hand-delivery" checked>
                                    <label class="form-check-label" for="checkout-hand-delivery">Recolha em mão com o vendedor: grátis</label>
                                </div>
                                <div class="form-check">
                                    <input class="form-check-input" type="radio" name="entrega" value="correio" id="checkout-contact">
                                    <label class="form-check-label" for="checkout-contact">Envio por correio: €3,90</label>
                                </div>
                            </fieldset>
                        </div>
                        <!-- resumo da compra -->
                        <div class="col-12 col-md-5">
                            <div class="px-tile p-3">
                                <p class="text-mini mb-3">Resumo</p>
                                <div id="checkout-summary" class="mb-2"></div>
                                <div class="d-flex justify-content-between mb-3"><span>Entrega</span><span id="checkout-shipping">Grátis</span></div>
                                <div class="d-flex justify-content-between align-items-center px-row pt-3">
                                    <span class="text-mini">Total</span><span id="checkout-total" class="price">€0,00</span>
                                </div>
                            </div>
                            <p class="product-meta mt-4 mb-0"><i class="bi bi-info-circle" aria-hidden="true"></i> O pagamento é combinado diretamente com quem vende, na entrega.</p>
                        </div>
                    </div>
                </div>
                <div class="modal-footer p-3 gap-3">
                    <button class="btn btn-px" type="button" data-bs-dismiss="modal">Voltar</button>
                    <button class="btn btn-px btn-px-green d-flex align-items-center gap-2" type="submit"><i class="bi bi-check-square-fill" aria-hidden="true"></i> Confirmar compra</button>
                </div>
            </form>
        </div>
    </div>

    <!-- ===== (DAYANE) carrinho ===== -->
    <div class="modal fade modal-level" id="levelComplete" tabindex="-1" role="dialog" aria-labelledby="level-complete-title" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content catalogue text-center">
                <div class="modal-body p-4 p-md-5">
                    <h2 class="lc-title mb-4" id="level-complete-title">Level Complete!</h2>
                    <div class="d-flex justify-content-center align-items-end gap-3 mb-4" aria-hidden="true">
                        <i class="bi bi-star-fill fs-4 text-blue"></i>
                        <i class="bi bi-trophy-fill lc-trophy"></i>
                        <i class="bi bi-star-fill fs-4 text-pink"></i>
                    </div>
                    <p class="lead mb-4">A sua compra foi concluída com sucesso!</p>
                    <div class="text-start p-3 mb-4">
                        <div class="px-row d-flex justify-content-between align-items-center py-2"><span>Itens recolhidos</span><span id="level-complete-items" class="lc-value"></span></div>
                        <div class="px-row d-flex justify-content-between align-items-center py-2"><span>Total</span><span id="level-complete-total" class="lc-value"></span></div>
                        <div class="px-row d-flex justify-content-between align-items-center py-2"><span>Bónus</span><span class="lc-value">+50 XP</span></div>
                        <div class="px-row d-flex justify-content-between align-items-center py-2"><span>Pedido</span><span id="level-complete-order" class="lc-value"></span></div>
                    </div>
                    <p class="product-meta mb-4"><i class="bi bi-star-fill text-green" aria-hidden="true"></i> Os vendedores vão receber uma mensagem para combinar a entrega.</p>
                    <button class="btn btn-px btn-px-yellow" type="button" data-bs-dismiss="modal">Continuar a jogar</button>
                </div>
            </div>
        </div>
    </div> <!-- xx==xx== FIM carrinho (DAYANE) xx==xx== -->
`,
        footer: `
<footer class="pixel-footer mt-4 py-3">
        <div class="container">

            <!-- Grelha de 4 colunas -->
            <div class="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-2 text-center">

                <div class="col">
                    <div class="pixel-card h-100 p-2 d-flex flex-column justify-content-center align-items-center">
                        <div class="d-flex align-items-center gap-2 mb-1">
                            <i class="bi bi-recycle fs-4 text-success"></i>
                            <span class="fw-bold text-uppercase small">Reutilizar</span>
                        </div>
                        <p class="mb-0 text-muted extra-small">Dê 2ª vida a brinquedos e livros.</p>
                    </div>
                </div>

                <div class="col">
                    <div class="pixel-card h-100 p-2 d-flex flex-column justify-content-center align-items-center">
                        <div class="d-flex align-items-center gap-2 mb-1">
                            <i class="bi bi-people-fill fs-4 text-warning"></i>
                            <span class="fw-bold text-uppercase small">Comunidade</span>
                        </div>
                        <p class="mb-0 text-muted extra-small">Feito por e para a vizinhança.</p>
                    </div>
                </div>

                <div class="col">
                    <div class="pixel-card h-100 p-2 d-flex flex-column justify-content-center align-items-center">
                        <div class="d-flex align-items-center gap-2 mb-1">
                            <i class="bi bi-truck fs-4 text-info"></i>
                            <span class="fw-bold text-uppercase small">Entregas</span>
                        </div>
                        <p class="mb-0 text-muted extra-small">Recolha em mão ou envio por correio.</p>
                    </div>
                </div>

                <div class="col">
                    <div class="pixel-card h-100 p-2 highlight-card d-flex flex-column justify-content-center align-items-center">
                        <div class="d-flex align-items-center gap-2 mb-1">
                            <i class="bi bi-controller fs-4 text-danger"></i>
                            <span class="fw-bold text-uppercase small">Bazar</span>
                        </div>
                        <p class="mb-0 text-muted extra-small">Sem desperdício. Mais diversão!</p>
                    </div>
                </div>

            </div>

            <!-- Linha do Copyright e Botão TOP em tamanho reduzido -->
            <div class="d-flex flex-column flex-md-row justify-content-between align-items-center mt-3 pt-2 border-top border-2 border-dark">
                <p class="mb-1 mb-md-0 extra-small fw-bold">
                    © <span id="current-year"></span> BAZAR · Feito com <i class="bi bi-heart-fill text-danger"></i> em Portugal.
                </p>

                <button id="back-to-top" class="btn btn-pixel btn-sm py-0 px-2 extra-small fw-bold">
                    <i class="bi bi-arrow-up-square-fill me-1"></i> TOP
                </button>
            </div>

        </div>
    </footer> <!-- xx==xx== FIM do footer xx==xx== -->
`,
        contact: `
<!-- 1. BOTÃO FLUTUANTE NA DIREITA -->
    <button type="button" 
            class="btn btn-px btn-px-yellow btn-contact position-fixed bottom-0 end-0 mb-5 z-3 d-none d-md-inline-block" 
            data-bs-toggle="modal" 
            data-bs-target="#contactModal" 
            title="Abrir Formulário de Contacto" aria-label="Abrir formulário de contacto">
        <i class="bi bi-envelope-paper-fill" aria-hidden="true"></i>
    </button>

    <!-- 2. JANELA MODAL -->
    <div class="modal fade contact-modal" id="contactModal" tabindex="-1" aria-labelledby="contactModalLabel" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content border-3 border-dark shadow-lg">
                
                <div class="modal-header bg-dark text-white">
                    <h5 class="modal-title fw-bold" id="contactModalLabel">
                        <i class="bi bi-envelope-heart text-warning me-2"></i>Contacto
                    </h5>
                    <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Fechar"></button>
                </div>

                <div class="modal-body p-4">

                    <!-- O FORMULÁRIO FICA DENTRO DO MODAL -->

                    <form class="contact-form needs-validation" novalidate>
                        
                        <div class="mb-3">
                            <label for="contact-name" class="form-label fw-bold">Nome completo</label>
                            <input type="text" class="form-control border-2" id="contact-name" name="nome" placeholder="O teu nome" required>
                            <div class="invalid-feedback">Por favor, insere o teu nome.</div>
                        </div>

                        <div class="mb-3">
                            <label for="contact-email" class="form-label fw-bold">Endereço de Email</label>
                            <input type="email" class="form-control border-2" id="contact-email" name="email" placeholder="nome@exemplo.com" required>
                            <div class="invalid-feedback">Por favor, insere um email válido.</div>
                        </div>

                        <div class="mb-3">
                            <label for="contact-subject" class="form-label fw-bold">Assunto</label>
                            <select class="form-select border-2" id="contact-subject" name="assunto" required>
                                <option value="" selected disabled>Escolhe uma opção...</option>
                                <option value="duvida">Dúvida sobre um produto</option>
                                <option value="doacao">Doações</option>
                                <option value="outro">Outro assunto</option>
                            </select>
                            <div class="invalid-feedback">Por favor, seleciona um assunto.</div>
                        </div>

                        <div class="mb-3">
                            <label for="contact-message" class="form-label fw-bold">Mensagem</label>
                            <textarea class="form-control border-2" id="contact-message" name="mensagem" rows="4" placeholder="Escreve a tua mensagem aqui..." required></textarea>
                            <div class="invalid-feedback">Por favor, escreve uma mensagem.</div>
                        </div>

                        <button type="submit" class="btn btn-dark w-100 fw-bold py-2 border-2">
                            <i class="bi bi-send-fill me-2"></i>Enviar Mensagem
                        </button>
                    </form>

                    <div id="contact-success" class="alert alert-success mt-3 d-none border-2 border-dark" role="alert">
                        <i class="bi bi-check-circle-fill me-2"></i>Mensagem enviada com sucesso!
                    </div>
                </div>

            </div>
        </div>
    </div>
`,
    };

    for (const [name, markup] of Object.entries(templates)) {
        const mount = document.querySelector(`[data-layout="${name}"]`);
        if (mount) {
            mount.innerHTML = markup;
        }
    }

    // Mark the active navbar link from the page declared on <body data-page>.
    const page = document.body.dataset.page;
    if (page) {
        const link = document.querySelector(`.navbar-nav a[href="${page}.html"]`);
        if (link) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        }
    }
})();
